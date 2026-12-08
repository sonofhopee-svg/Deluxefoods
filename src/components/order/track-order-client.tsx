"use client";

import { useState } from "react";
import OrderTimeline, { OrderNotFound } from "@/components/order/order-timeline";
import { formatNaira, statusLabel } from "@/lib/format";
import type { OrderEvent, OrderStatus } from "@/types";

interface TrackedOrder {
  order_number: string;
  customer_name: string;
  status: OrderStatus;
  payment_method: string;
  payment_status: string;
  delivery_type: string;
  address: string;
  city: string;
  subtotal: number;
  delivery_fee: number;
  total: number;
  created_at: string;
  items: { product_name: string; unit_price: number; quantity: number; line_total: number }[];
  events: { status: string; note: string | null; created_at: string }[];
}

export default function TrackOrderClient({ initialNumber }: { initialNumber?: string }) {
  const [number, setNumber] = useState(initialNumber ?? "");
  const [order, setOrder] = useState<TrackedOrder | null>(null);
  const [notFound, setNotFound] = useState<string | null>(null);
  const [invalid, setInvalid] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function track(value: string) {
    const v = value.trim().toUpperCase();
    if (!/^DF-[A-Z0-9]{5,12}$/.test(v)) {
      setInvalid("Order numbers look like DF-102348 — letters DF- followed by digits.");
      setOrder(null);
      setNotFound(null);
      return;
    }
    setLoading(true);
    setInvalid(null);
    setNotFound(null);
    setOrder(null);
    try {
      const res = await fetch(`/api/orders/track?number=${encodeURIComponent(v)}`);
      const data = await res.json();
      if (res.ok && data.ok) {
        setOrder(data.order as TrackedOrder);
      } else if (res.status === 404) {
        setNotFound(v);
      } else {
        setInvalid(data.error ?? "Something went wrong — please try again.");
      }
    } catch {
      setInvalid("Network error — please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      {/* search form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          track(number);
        }}
        className="mx-auto flex max-w-2xl flex-col gap-4 sm:flex-row"
      >
        <label htmlFor="track-number" className="sr-only">
          Order number
        </label>
        <input
          id="track-number"
          value={number}
          onChange={(e) => setNumber(e.target.value)}
          placeholder="DF-102348"
          className="input-field flex-1 !py-4 text-center font-serif text-[18px] tracking-[0.1em] sm:text-left"
          autoComplete="off"
          spellCheck={false}
        />
        <button type="submit" disabled={loading} className="btn-fill !py-4 disabled:cursor-wait disabled:opacity-70">
          {loading ? "Checking…" : "Track Order"}
        </button>
      </form>
      {invalid && (
        <p role="alert" className="mx-auto mt-4 max-w-2xl border border-red-200 bg-red-50 px-4 py-3 text-[13.5px] text-red-700">
          {invalid}
        </p>
      )}

      {order && (
        <div className="mx-auto mt-14 max-w-5xl">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
            {/* timeline */}
            <div className="order-2 lg:order-1">
              <h2 className="font-serif text-[24px] text-charcoal">Delivery timeline</h2>
              <p className="mb-8 mt-2 text-[13px] text-ink/45">
                Statuses below come directly from our order system — nothing here is a simulation.
              </p>
              <OrderTimeline
                status={order.status}
                events={order.events as OrderEvent[]}
              />
            </div>

            {/* summary */}
            <div className="order-1 border border-ink/12 bg-white p-8 lg:order-2">
              <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-brown">Order</p>
              <p className="mt-1 font-serif text-[30px] text-charcoal">{order.order_number}</p>
              <span className="mt-3 inline-block bg-charcoal px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.24em] text-cream">
                {statusLabel(order.status)}
              </span>

              <dl className="mt-6 space-y-2 border-t border-dashed border-ink/15 pt-5 text-[13.5px]">
                <div className="flex justify-between gap-4">
                  <dt className="text-ink/50">Placed</dt>
                  <dd className="text-ink/80">{new Date(order.created_at.replace(" ", "T") + "Z").toLocaleString("en-NG", { dateStyle: "medium", timeStyle: "short" })}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-ink/50">Customer</dt>
                  <dd className="text-ink/80">{order.customer_name}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-ink/50">{order.delivery_type === "pickup" ? "Collection" : "Delivering to"}</dt>
                  <dd className="max-w-[60%] text-right text-ink/80">{order.delivery_type === "pickup" ? "Pickup at our location" : `${order.address}, ${order.city}`}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-ink/50">Payment</dt>
                  <dd className="text-ink/80">
                    {order.payment_method === "pay_on_delivery" ? "Pay on delivery" : order.payment_method === "paystack" ? "Paystack" : "Flutterwave"}
                    <span className="ml-2 text-[11px] uppercase tracking-[0.14em] text-brown">{order.payment_status.replace("_", " ")}</span>
                  </dd>
                </div>
              </dl>

              <div className="mt-6 border-t border-dashed border-ink/15 pt-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-ink/45">Items</p>
                <ul className="mt-3 space-y-2.5">
                  {order.items.map((i, idx) => (
                    <li key={idx} className="flex justify-between gap-3 text-[13.5px]">
                      <span className="text-ink/80">
                        {i.quantity} × {i.product_name}
                      </span>
                      <span className="shrink-0 text-charcoal">{formatNaira(i.line_total)}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 space-y-1.5 border-t border-ink/10 pt-4 text-[13.5px]">
                  <div className="flex justify-between text-ink/60">
                    <span>Subtotal</span>
                    <span>{formatNaira(order.subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-ink/60">
                    <span>Delivery</span>
                    <span>{order.delivery_fee === 0 ? "Free" : formatNaira(order.delivery_fee)}</span>
                  </div>
                  <div className="flex justify-between pt-1 font-serif text-[18px] text-charcoal">
                    <span>Total</span>
                    <span>{formatNaira(order.total)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {notFound && (
        <div className="mx-auto mt-14 max-w-2xl">
          <OrderNotFound number={notFound} />
        </div>
      )}
    </div>
  );
}
