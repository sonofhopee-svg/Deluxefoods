"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import db from "./db";
import { requireAdmin } from "./auth";
import { updateOrderStatus } from "./orders";

async function guard() {
  const admin = await requireAdmin();
  if (!admin) throw new Error("Unauthorized");
  return admin;
}

export async function advanceOrderStatusAction(formData: FormData): Promise<void> {
  await guard();
  const orderId = Number(formData.get("orderId"));
  const status = String(formData.get("status") ?? "");
  const note = String(formData.get("note") ?? "").slice(0, 300);
  if (!Number.isInteger(orderId) || !status) return;
  updateOrderStatus(orderId, status, note || undefined);
  revalidatePath("/admin/orders");
  revalidatePath("/admin");
}

export async function updateProductAction(formData: FormData): Promise<void> {
  await guard();
  const schema = z.object({
    id: z.number().int().positive(),
    price: z.number().min(0),
    stock: z.number().int().min(0),
    isActive: z.boolean(),
    isFeatured: z.boolean(),
    isBestseller: z.boolean(),
  });
  const parsed = schema.safeParse({
    id: Number(formData.get("id")),
    price: Number(formData.get("price")),
    stock: Number(formData.get("stock")),
    isActive: formData.get("isActive") === "on",
    isFeatured: formData.get("isFeatured") === "on",
    isBestseller: formData.get("isBestseller") === "on",
  });
  if (!parsed.success) return;
  const { id, price, stock, isActive, isFeatured, isBestseller } = parsed.data;
  db.prepare(
    "UPDATE products SET price = ?, stock = ?, is_active = ?, is_featured = ?, is_bestseller = ? WHERE id = ?"
  ).run(price, stock, isActive ? 1 : 0, isFeatured ? 1 : 0, isBestseller ? 1 : 0, id);
  revalidatePath("/admin/products");
  revalidatePath("/shop");
  revalidatePath("/menu");
}

export async function markEnquiryAction(formData: FormData): Promise<void> {
  await guard();
  const id = Number(formData.get("id"));
  const status = String(formData.get("status") ?? "handled");
  if (!Number.isInteger(id)) return;
  db.prepare("UPDATE enquiries SET status = ? WHERE id = ?").run(status, id);
  revalidatePath("/admin/enquiries");
  revalidatePath("/admin");
}
