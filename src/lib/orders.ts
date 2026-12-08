import { z } from "zod";
import db from "./db";
import { getProductsByIds } from "./queries";
import { deliveryFeeFor, orderNumber, ORDER_STEPS } from "./format";
import { initializePayment, type PaymentProvider } from "./payments";
import type { Order } from "@/types";

const createOrderSchema = z.object({
  items: z
    .array(z.object({ productId: z.number().int().positive(), qty: z.number().int().min(1).max(99) }))
    .min(1, "Your cart is empty."),
  customer: z.object({
    name: z.string().trim().min(2, "Please enter your full name.").max(120),
    email: z.string().trim().email("Please enter a valid email address."),
    phone: z.string().trim().min(7, "Please enter a valid phone number.").max(30),
    address: z.string().trim().min(6, "Please enter your delivery address.").max(300),
    city: z.string().trim().min(2, "Please enter your city.").max(120),
    instructions: z.string().trim().max(500).optional().or(z.literal("")),
  }),
  deliveryType: z.enum(["delivery", "pickup"]),
  paymentMethod: z.enum(["paystack", "flutterwave", "pay_on_delivery"]),
});

export type CreateOrderInput = z.infer<typeof createOrderSchema>;

export type CreateOrderResult =
  | {
      ok: true;
      orderId: number;
      orderNumber: string;
      paymentUrl: string | null;
      paymentConfigured: boolean;
    }
  | { ok: false; error: string };

export async function createOrder(input: unknown, userId: number | null): Promise<CreateOrderResult> {
  const parsed = createOrderSchema.safeParse(input);
  if (!parsed.success) {
    const first = parsed.error.issues[0];
    return { ok: false, error: first ? first.message : "Invalid order details." };
  }
  const { items, customer, deliveryType, paymentMethod } = parsed.data;

  // Server-side price and stock authority — client prices are never trusted.
  const products = getProductsByIds(items.map((i) => i.productId));
  const byId = new Map(products.map((p) => [p.id, p]));
  const lines: { productId: number; name: string; price: number; qty: number; lineTotal: number }[] = [];

  for (const item of items) {
    const p = byId.get(item.productId);
    if (!p) return { ok: false, error: "One of the items in your cart is no longer available." };
    if (item.qty > p.stock) {
      return { ok: false, error: `Only ${p.stock} × ${p.name} left in stock.` };
    }
    lines.push({
      productId: p.id,
      name: p.name,
      price: p.price,
      qty: item.qty,
      lineTotal: p.price * item.qty,
    });
  }

  const subtotal = lines.reduce((s, l) => s + l.lineTotal, 0);
  const fee = deliveryFeeFor(subtotal, deliveryType);
  const total = subtotal + fee;
  const number = orderNumber();

  const tx = db.transaction(() => {
    const r = db
      .prepare(
        `INSERT INTO orders (order_number, user_id, customer_name, email, phone, address, city, instructions,
          delivery_type, subtotal, delivery_fee, total, status, payment_method, payment_status, payment_reference)
         VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`
      )
      .run(
        number,
        userId,
        customer.name,
        customer.email,
        customer.phone,
        customer.address,
        customer.city,
        customer.instructions || "",
        deliveryType,
        subtotal,
        fee,
        total,
        "confirmed",
        paymentMethod,
        paymentMethod === "pay_on_delivery" ? "pay_on_delivery" : "pending",
        null
      );
    const orderId = Number(r.lastInsertRowid);
    for (const l of lines) {
      db.prepare(
        "INSERT INTO order_items (order_id, product_id, product_name, unit_price, quantity, line_total) VALUES (?,?,?,?,?,?)"
      ).run(orderId, l.productId, l.name, l.price, l.qty, l.lineTotal);
      db.prepare("UPDATE products SET stock = MAX(0, stock - ?) WHERE id = ?").run(l.qty, l.productId);
    }
    db.prepare("INSERT INTO order_events (order_id, status, note) VALUES (?,?,?)").run(
      orderId,
      "confirmed",
      "Order confirmed. Thank you for choosing Deluxe Foods."
    );
    return orderId;
  });

  const orderId = tx();
  const order = db.prepare("SELECT * FROM orders WHERE id = ?").get(orderId) as unknown as Order;

  let paymentUrl: string | null = null;
  let paymentConfigured = true;
  if (paymentMethod !== "pay_on_delivery") {
    try {
      const init = await initializePayment(order, paymentMethod as PaymentProvider);
      if (init.configured) {
        paymentUrl = init.url;
        db.prepare("UPDATE orders SET payment_reference = ? WHERE id = ?").run(order.order_number, orderId);
      } else {
        paymentConfigured = false;
        db.prepare("INSERT INTO order_events (order_id, status, note) VALUES (?,?,?)").run(
          orderId,
          "confirmed",
          "Online payment pending — provider credentials not yet configured."
        );
      }
    } catch {
      paymentConfigured = false;
      db.prepare("INSERT INTO order_events (order_id, status, note) VALUES (?,?,?)").run(
        orderId,
        "confirmed",
        "Online payment could not be initialised — our team will contact you."
      );
    }
  }

  return { ok: true, orderId, orderNumber: number, paymentUrl, paymentConfigured };
}

const STATUS_INDEX = ORDER_STEPS.map((s) => s.key);

export function updateOrderStatus(orderId: number, nextStatus: string, note?: string): { ok: boolean; error?: string } {
  const order = db.prepare("SELECT * FROM orders WHERE id = ?").get(orderId) as unknown as Order | undefined;
  if (!order) return { ok: false, error: "Order not found." };
  const idx = STATUS_INDEX.indexOf(nextStatus as Order["status"]);
  if (idx < 0) return { ok: false, error: "Unknown status." };
  const currentIdx = STATUS_INDEX.indexOf(order.status);
  if (nextStatus === order.status) return { ok: false, error: "Order is already in this status." };
  if (idx < currentIdx) return { ok: false, error: "Cannot move an order backwards in the pipeline." };

  db.prepare("UPDATE orders SET status = ?, updated_at = datetime('now') WHERE id = ?").run(nextStatus, orderId);
  db.prepare("INSERT INTO order_events (order_id, status, note) VALUES (?,?,?)").run(
    orderId,
    nextStatus,
    note || null
  );
  return { ok: true };
}
