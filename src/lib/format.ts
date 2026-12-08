import type { OrderStatus } from "@/types";

export const SITE = {
  name: "Deluxe Foods",
  tagline: "Premium Restaurant · Online Food Market · Delivery & Logistics",
  phone: "+234 000 000 0000", // PLACEHOLDER — replace with the client's business line
  phoneHref: "tel:+2340000000000",
  whatsapp: "https://wa.me/2340000000000", // PLACEHOLDER — replace with the client's WhatsApp line
  email: "hello@deluxefoods.ng", // PLACEHOLDER — replace with the client's mailbox
  hours: [
    { days: "Monday — Friday", time: "11:00 AM – 10:00 PM" },
    { days: "Saturday", time: "11:00 AM – 11:00 PM" },
    { days: "Sunday", time: "12:00 PM – 9:00 PM" },
  ],
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://deluxefoods.ng",
};

export const DELIVERY = {
  fee: 3500, // ₦ flat local delivery fee (demo setting — configurable per client)
  freeThreshold: 80000, // free delivery from ₦80,000
};

export function formatNaira(n: number): string {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(n);
}

export function deliveryFeeFor(subtotal: number, deliveryType: string): number {
  if (deliveryType !== "delivery") return 0;
  return subtotal >= DELIVERY.freeThreshold ? 0 : DELIVERY.fee;
}

export const ORDER_STEPS: { key: OrderStatus; label: string; blurb: string }[] = [
  { key: "confirmed", label: "Order Confirmed", blurb: "We have received your order and confirmed the details." },
  { key: "processing", label: "Processing", blurb: "Your order is being processed and payment verified." },
  { key: "preparation", label: "Preparation", blurb: "Our kitchen and packers are preparing your items." },
  { key: "dispatched", label: "Dispatched", blurb: "Your order has left our facility with a delivery partner." },
  { key: "out_for_delivery", label: "Out for Delivery", blurb: "Your rider is on the way to your address." },
  { key: "delivered", label: "Delivered", blurb: "Your order has been delivered. Enjoy every bite." },
];

export function statusLabel(key: string): string {
  return ORDER_STEPS.find((s) => s.key === key)?.label ?? key;
}

export function formatDateTime(value: string): string {
  const d = new Date(value.includes("T") ? value : value.replace(" ", "T") + "Z");
  if (Number.isNaN(d.getTime())) return value;
  return d.toLocaleString("en-NG", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function orderNumber(): string {
  const n = Date.now().toString(36).toUpperCase().slice(-6);
  const r = Math.floor(Math.random() * 46656).toString(36).toUpperCase().padStart(3, "0");
  return `DF-${n}${r}`;
}

export function slugify(s: string): string {
  return s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}
