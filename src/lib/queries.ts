import db from "./db";
import type { Category, Product, Promotion, Order, OrderItemRow, OrderEvent } from "@/types";

/* ---------- mappers ---------- */

type Raw = Record<string, unknown>;

function mapProduct(r: Raw): Product {
  return {
    id: Number(r.id),
    slug: String(r.slug),
    name: String(r.name),
    description: String(r.description ?? ""),
    price: Number(r.price),
    unit: String(r.unit ?? "each"),
    image: String(r.image ?? ""),
    category_id: Number(r.category_id),
    stock: Number(r.stock),
    is_featured: !!Number(r.is_featured),
    is_bestseller: !!Number(r.is_bestseller),
    is_active: !!Number(r.is_active),
    badge: String(r.badge ?? ""),
    category_slug: r.category_slug ? String(r.category_slug) : undefined,
    category_name: r.category_name ? String(r.category_name) : undefined,
  };
}

function mapOrder(r: Raw): Order {
  return {
    id: Number(r.id),
    order_number: String(r.order_number),
    user_id: r.user_id == null ? null : Number(r.user_id),
    customer_name: String(r.customer_name),
    email: String(r.email),
    phone: String(r.phone),
    address: String(r.address ?? ""),
    city: String(r.city ?? ""),
    instructions: r.instructions ? String(r.instructions) : null,
    delivery_type: String(r.delivery_type) as "delivery" | "pickup",
    subtotal: Number(r.subtotal),
    delivery_fee: Number(r.delivery_fee),
    total: Number(r.total),
    status: String(r.status) as Order["status"],
    payment_method: String(r.payment_method),
    payment_status: String(r.payment_status) as Order["payment_status"],
    payment_reference: r.payment_reference ? String(r.payment_reference) : null,
    created_at: String(r.created_at),
    updated_at: String(r.updated_at),
  };
}

const P_SELECT = `
  SELECT p.*, c.slug AS category_slug, c.name AS category_name
  FROM products p JOIN categories c ON c.id = p.category_id
`;

/* ---------- categories ---------- */

export function getCategories(kind?: "menu" | "shop"): Category[] {
  const rows = kind
    ? db.prepare("SELECT * FROM categories WHERE kind = ? ORDER BY sort").all(kind)
    : db.prepare("SELECT * FROM categories ORDER BY kind, sort").all();
  return (rows as Raw[]).map((r) => ({
    id: Number(r.id),
    slug: String(r.slug),
    name: String(r.name),
    kind: String(r.kind) as "menu" | "shop",
    description: String(r.description ?? ""),
    image: String(r.image ?? ""),
    sort: Number(r.sort),
  }));
}

/* ---------- products ---------- */

export function getProducts(opts: {
  kind?: "menu" | "shop";
  categorySlug?: string;
  search?: string;
  sort?: string;
  featured?: boolean;
  bestseller?: boolean;
  limit?: number;
} = {}): Product[] {
  const where: string[] = ["p.is_active = 1"];
  const params: unknown[] = [];

  if (opts.kind) {
    where.push("c.kind = ?");
    params.push(opts.kind);
  }
  if (opts.categorySlug) {
    where.push("c.slug = ?");
    params.push(opts.categorySlug);
  }
  if (opts.search) {
    where.push("(p.name LIKE ? OR p.description LIKE ? OR c.name LIKE ?)");
    const s = `%${opts.search}%`;
    params.push(s, s, s);
  }
  if (opts.featured) where.push("p.is_featured = 1");
  if (opts.bestseller) where.push("p.is_bestseller = 1");

  let order = "p.name ASC";
  switch (opts.sort) {
    case "price-asc": order = "p.price ASC"; break;
    case "price-desc": order = "p.price DESC"; break;
    case "name-asc": order = "p.name ASC"; break;
    case "name-desc": order = "p.name DESC"; break;
    case "featured": order = "p.is_featured DESC, p.is_bestseller DESC, p.name ASC"; break;
  }

  let sql = `${P_SELECT} WHERE ${where.join(" AND ")} ORDER BY ${order}`;
  if (opts.limit) sql += ` LIMIT ${Number(opts.limit)}`;

  return (db.prepare(sql).all(...params) as Raw[]).map(mapProduct);
}

export function getProductBySlug(slug: string): Product | null {
  const row = db.prepare(`${P_SELECT} WHERE p.slug = ? AND p.is_active = 1`).get(slug) as Raw | undefined;
  return row ? mapProduct(row) : null;
}

export function getRelatedProducts(p: Product, limit = 4): Product[] {
  const rows = db
    .prepare(`${P_SELECT} WHERE p.category_id = ? AND p.id != ? AND p.is_active = 1 ORDER BY RANDOM() LIMIT ?`)
    .all(p.category_id, p.id, limit);
  return (rows as Raw[]).map(mapProduct);
}

export function getProductsByIds(ids: number[]): Product[] {
  if (ids.length === 0) return [];
  const placeholders = ids.map(() => "?").join(",");
  const rows = db
    .prepare(`${P_SELECT} WHERE p.id IN (${placeholders}) AND p.is_active = 1`)
    .all(...ids);
  return (rows as Raw[]).map(mapProduct);
}

export function getProductsBySlugs(slugs: string[]): Product[] {
  if (slugs.length === 0) return [];
  const placeholders = slugs.map(() => "?").join(",");
  const rows = db
    .prepare(`${P_SELECT} WHERE p.slug IN (${placeholders}) AND p.is_active = 1`)
    .all(...slugs);
  return (rows as Raw[]).map(mapProduct);
}

/* ---------- promotions ---------- */

export function getPromotions(): Promotion[] {
  const rows = db.prepare("SELECT * FROM promotions WHERE is_active = 1 ORDER BY sort").all();
  return (rows as Raw[]).map((r) => ({
    id: Number(r.id),
    slug: String(r.slug),
    title: String(r.title),
    subtitle: String(r.subtitle ?? ""),
    description: String(r.description ?? ""),
    image: String(r.image ?? ""),
    tag: String(r.tag ?? ""),
    discount_label: String(r.discount_label ?? ""),
    cta_label: String(r.cta_label ?? "Shop Now"),
    cta_href: String(r.cta_href ?? "/shop"),
    is_active: true,
    sort: Number(r.sort),
  }));
}

/* ---------- orders ---------- */

export function getOrderByNumber(number: string): Order | null {
  const row = db.prepare("SELECT * FROM orders WHERE UPPER(order_number) = UPPER(?)").get(number.trim()) as Raw | undefined;
  if (!row) return null;
  const order = mapOrder(row);
  order.items = (db.prepare("SELECT * FROM order_items WHERE order_id = ?").all(order.id) as Raw[]).map((i) => ({
    id: Number(i.id),
    order_id: Number(i.order_id),
    product_id: i.product_id == null ? null : Number(i.product_id),
    product_name: String(i.product_name),
    unit_price: Number(i.unit_price),
    quantity: Number(i.quantity),
    line_total: Number(i.line_total),
  }));
  order.events = (db.prepare("SELECT * FROM order_events WHERE order_id = ? ORDER BY created_at ASC, id ASC").all(order.id) as Raw[]).map((e) => ({
    id: Number(e.id),
    order_id: Number(e.order_id),
    status: String(e.status),
    note: e.note ? String(e.note) : null,
    created_at: String(e.created_at),
  }));
  return order;
}

export function getOrderById(id: number): Order | null {
  const row = db.prepare("SELECT * FROM orders WHERE id = ?").get(id) as Raw | undefined;
  return row ? mapOrder(row) : null;
}

export function getOrderFullById(id: number): { order: Order; items: OrderItemRow[]; events: OrderEvent[] } | null {
  const row = db.prepare("SELECT * FROM orders WHERE id = ?").get(id) as Raw | undefined;
  if (!row) return null;
  const order = mapOrder(row);
  const items = (db.prepare("SELECT * FROM order_items WHERE order_id = ?").all(id) as Raw[]).map((i) => ({
    id: Number(i.id),
    order_id: Number(i.order_id),
    product_id: i.product_id == null ? null : Number(i.product_id),
    product_name: String(i.product_name),
    unit_price: Number(i.unit_price),
    quantity: Number(i.quantity),
    line_total: Number(i.line_total),
  }));
  const events = (db.prepare("SELECT * FROM order_events WHERE order_id = ? ORDER BY created_at ASC, id ASC").all(id) as Raw[]).map((e) => ({
    id: Number(e.id),
    order_id: Number(e.order_id),
    status: String(e.status),
    note: e.note ? String(e.note) : null,
    created_at: String(e.created_at),
  }));
  return { order, items, events };
}

export function getAllOrders(limit = 100): Order[] {
  const rows = db.prepare("SELECT * FROM orders ORDER BY created_at DESC, id DESC LIMIT ?").all(limit);
  return (rows as Raw[]).map(mapOrder);
}

export function getUserOrders(userId: number): Order[] {
  const rows = db.prepare("SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC, id DESC").all(userId);
  return (rows as Raw[]).map(mapOrder);
}

export function getRecentOrdersForEmail(email: string): Order[] {
  const rows = db.prepare("SELECT * FROM orders WHERE LOWER(email) = LOWER(?) ORDER BY created_at DESC LIMIT 20").all(email);
  return (rows as Raw[]).map(mapOrder);
}

/* ---------- admin ---------- */

export function getAdminStats() {
  const products = db.prepare("SELECT COUNT(*) AS c FROM products WHERE is_active = 1").get() as { c: number };
  const orders = db.prepare("SELECT COUNT(*) AS c FROM orders").get() as { c: number };
  const revenue = db.prepare("SELECT COALESCE(SUM(total),0) AS s FROM orders WHERE payment_status IN ('paid','pay_on_delivery')").get() as { s: number };
  const newEnquiries = db.prepare("SELECT COUNT(*) AS c FROM enquiries WHERE status = 'new'").get() as { c: number };
  const lowStock = db.prepare("SELECT COUNT(*) AS c FROM products WHERE stock < 20 AND is_active = 1").get() as { c: number };
  return {
    products: products.c,
    orders: orders.c,
    revenue: Number(revenue.s),
    newEnquiries: newEnquiries.c,
    lowStock: lowStock.c,
  };
}

export function getEnquiries(): (Omit<import("@/types").Enquiry, never>)[] {
  const rows = db.prepare("SELECT * FROM enquiries ORDER BY created_at DESC, id DESC LIMIT 200").all();
  return (rows as Raw[]).map((r) => ({
    id: Number(r.id),
    type: String(r.type),
    name: String(r.name),
    email: String(r.email),
    phone: String(r.phone ?? ""),
    company: r.company ? String(r.company) : null,
    subject: r.subject ? String(r.subject) : null,
    message: String(r.message),
    meta: r.meta ? String(r.meta) : null,
    status: String(r.status),
    created_at: String(r.created_at),
  }));
}

export function getProductsAdmin(): Product[] {
  const rows = db.prepare(`${P_SELECT} ORDER BY p.id ASC`).all();
  return (rows as Raw[]).map(mapProduct);
}
