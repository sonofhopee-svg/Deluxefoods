import db from "./db";
import { SITE } from "./format";
import type { Order } from "@/types";

/*
 * Payment provider integration points — Paystack & Flutterwave (Nigeria).
 *
 * These are REAL integrations: when the merchant credentials below are set,
 * checkout redirects to the provider's hosted page and every callback is
 * verified server-side against the provider's API before an order is marked
 * paid. Card details never touch this server.
 *
 * Required environment variables (see .env.example):
 *   PAYSTACK_SECRET_KEY   — secret key from the Paystack dashboard
 *   FLW_SECRET_KEY        — secret key from the Flutterwave dashboard
 *   NEXT_PUBLIC_SITE_URL  — public base URL used for payment callbacks
 */

export type PaymentProvider = "paystack" | "flutterwave";

export function providerConfigured(provider: PaymentProvider): boolean {
  if (provider === "paystack") return Boolean(process.env.PAYSTACK_SECRET_KEY);
  return Boolean(process.env.FLW_SECRET_KEY);
}

function recordPayment(order: Order, provider: PaymentProvider, reference: string, status: string) {
  db.prepare("INSERT INTO payments (order_id, provider, reference, amount, status) VALUES (?,?,?,?,?)").run(
    order.id,
    provider,
    reference,
    order.total,
    status
  );
}

export async function initializePayment(
  order: Order,
  provider: PaymentProvider
): Promise<{ configured: true; url: string } | { configured: false }> {
  if (!providerConfigured(provider)) return { configured: false };
  const callback = `${SITE.url}/api/payments/${provider}/callback`;

  if (provider === "paystack") {
    const res = await fetch("https://api.paystack.co/transaction/initialize", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: order.email,
        amount: Math.round(order.total * 100), // kobo
        currency: "NGN",
        reference: order.order_number,
        callback_url: callback,
      }),
    });
    const data = (await res.json()) as { status?: boolean; message?: string; data?: { authorization_url?: string } };
    if (!data?.status || !data.data?.authorization_url) {
      throw new Error(data?.message || "Paystack initialization failed");
    }
    recordPayment(order, provider, order.order_number, "initialized");
    return { configured: true, url: data.data.authorization_url };
  }

  // flutterwave
  const res = await fetch("https://api.flutterwave.com/v3/payments", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.FLW_SECRET_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      tx_ref: order.order_number,
      amount: order.total,
      currency: "NGN",
      redirect_url: callback,
      customer: { email: order.email, name: order.customer_name, phonenumber: order.phone },
      customizations: {
        title: "Deluxe Foods",
        description: "Order payment",
      },
    }),
  });
  const data = (await res.json()) as { status?: string; message?: string; data?: { link?: string } };
  if (!data?.data?.link) {
    throw new Error(data?.message || "Flutterwave initialization failed");
  }
  recordPayment(order, provider, order.order_number, "initialized");
  return { configured: true, url: data.data.link };
}

function markOrderPaid(order: Order, provider: PaymentProvider, reference: string) {
  const tx = db.transaction(() => {
    db.prepare(
      "UPDATE payments SET status = 'success', verified_at = datetime('now') WHERE order_id = ? AND provider = ? AND reference = ?"
    ).run(order.id, provider, reference);
    db.prepare("UPDATE orders SET payment_status = 'paid', updated_at = datetime('now') WHERE id = ?").run(order.id);
    db.prepare(
      "UPDATE orders SET status = 'processing', updated_at = datetime('now') WHERE id = ? AND status = 'confirmed'"
    ).run(order.id);
    db.prepare("INSERT INTO order_events (order_id, status, note) VALUES (?,?,?)").run(
      order.id,
      "processing",
      `Payment verified server-side via ${provider === "paystack" ? "Paystack" : "Flutterwave"} (ref ${reference}).`
    );
  });
  tx();
}

export async function verifyPayment(
  provider: PaymentProvider,
  reference: string
): Promise<{ verified: boolean; orderId?: number; reason?: string }> {
  if (!providerConfigured(provider)) return { verified: false, reason: "provider_not_configured" };

  const order =
    (db.prepare("SELECT * FROM orders WHERE payment_reference = ? OR UPPER(order_number) = UPPER(?)").get(reference, reference) as
      | Record<string, unknown>
      | undefined) ?? undefined;
  if (!order) return { verified: false, reason: "order_not_found" };
  const mapped: Order = {
    id: Number(order.id),
    order_number: String(order.order_number),
    user_id: null,
    customer_name: String(order.customer_name),
    email: String(order.email),
    phone: String(order.phone),
    address: "", city: "", instructions: null,
    delivery_type: "delivery",
    subtotal: Number(order.subtotal),
    delivery_fee: Number(order.delivery_fee),
    total: Number(order.total),
    status: String(order.status) as Order["status"],
    payment_method: String(order.payment_method),
    payment_status: String(order.payment_status) as Order["payment_status"],
    payment_reference: null,
    created_at: String(order.created_at),
    updated_at: String(order.updated_at),
  };

  if (provider === "paystack") {
    const res = await fetch(`https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`, {
      headers: { Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}` },
    });
    const data = (await res.json()) as {
      status?: boolean;
      data?: { status?: string; amount?: number; currency?: string };
    };
    const ok = data?.status && data.data?.status === "success" && data.data.currency === "NGN" && (data.data.amount ?? 0) >= Math.round(mapped.total * 100);
    if (!ok) return { verified: false, reason: data?.data?.status ?? "verification_failed" };
    markOrderPaid(mapped, provider, reference);
    return { verified: true, orderId: mapped.id };
  }

  // flutterwave
  const res = await fetch(
    `https://api.flutterwave.com/v3/transactions/verify_by_reference?tx_ref=${encodeURIComponent(reference)}`,
    { headers: { Authorization: `Bearer ${process.env.FLW_SECRET_KEY}` } }
  );
  const data = (await res.json()) as {
    status?: string;
    data?: { status?: string; amount?: number; currency?: string };
  };
  const ok = data?.status === "success" && data.data?.status === "successful" && data.data.currency === "NGN" && (data.data.amount ?? 0) >= mapped.total;
  if (!ok) return { verified: false, reason: data?.data?.status ?? "verification_failed" };
  markOrderPaid(mapped, provider, reference);
  return { verified: true, orderId: mapped.id };
}
