import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import OrderTimeline from "@/components/order/order-timeline";
import { getOrderFullById } from "@/lib/queries";
import { formatNaira, formatDateTime, statusLabel } from "@/lib/format";

export const metadata: Metadata = {
  title: "Order Confirmation",
  description: "Your Deluxe Foods order confirmation and live status.",
  robots: { index: false, follow: false },
};

export default async function OrderConfirmationPage({ params }: { params: Promise<{ orderId: string }> }) {
  const { orderId } = await params;
  const id = Number(orderId);
  if (!Number.isInteger(id)) notFound();

  const full = getOrderFullById(id);
  if (!full) notFound();
  const { order, items, events } = full;

  const paid = order.payment_status === "paid";
  const onDelivery = order.payment_method === "pay_on_delivery" && order.payment_status === "pay_on_delivery";
  const pendingOnline = !paid && !onDelivery && (order.payment_method === "paystack" || order.payment_method === "flutterwave");

  return (
    <section className="band-cream py-16 lg:py-24">
      <div className="container-site">
        <div className="mx-auto max-w-3xl text-center">
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brown text-white">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
              <path d="M20 6 9 17l-5-5" />
            </svg>
          </span>
          <p className="eyebrow mt-8 justify-center">— Order Received —</p>
          <h1 className="mt-5 font-serif text-[clamp(2rem,4.4vw,3rem)] leading-tight text-charcoal">
            Thank you, {order.customer_name.split(" ")[0]}. Your kitchen queue has started.
          </h1>
          <p className="mt-4 text-[15px] text-muted">
            Order <strong className="text-charcoal">{order.order_number}</strong> · placed{" "}
            {formatDateTime(order.created_at)} · status{" "}
            <strong className="text-brown">{statusLabel(order.status)}</strong>
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-4">
            <Link href={`/track-order?number=${order.order_number}`} className="btn-fill">
              Track This Order
            </Link>
            <Link href="/menu" className="btn-brown-ghost">
              Order Something Else
            </Link>
          </div>
        </div>

        {/* payment status — honest messaging */}
        <div className="mx-auto mt-12 max-w-3xl">
          {paid ? (
            <div className="border border-emerald-200 bg-emerald-50 px-6 py-5 text-[14px] text-emerald-900">
              <strong>Payment verified.</strong> We confirmed your payment with{" "}
              {order.payment_method === "paystack" ? "Paystack" : "Flutterwave"} through their API —
              no screenshots, no guesswork.
            </div>
          ) : onDelivery ? (
            <div className="border border-ink/15 bg-white px-6 py-5 text-[14px] text-ink/70">
              <strong className="text-charcoal">Pay on delivery.</strong> Please have{" "}
              {formatNaira(order.total)} ready for the rider — cash or card at the door.
            </div>
          ) : pendingOnline ? (
            <div className="border border-brown/40 bg-white px-6 py-5 text-[14px] leading-relaxed text-ink/70">
              <strong className="text-charcoal">Online payment is pending.</strong> This store&rsquo;s
              {order.payment_method === "paystack" ? " Paystack" : " Flutterwave"} account is not yet
              activated, so your payment was not charged. Your order is fully recorded and our team
              will contact you on {order.phone} to arrange payment. Nothing has been charged to you.
            </div>
          ) : (
            <div className="border border-ink/15 bg-white px-6 py-5 text-[14px] text-ink/70">
              Payment status: <strong>{order.payment_status.replace("_", " ")}</strong>.
            </div>
          )}
        </div>

        {/* details */}
        <div className="mx-auto mt-12 grid max-w-5xl gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="border border-ink/12 bg-white p-8">
            <h2 className="font-serif text-[22px] text-charcoal">What you ordered</h2>
            <ul className="mt-6 space-y-4">
              {items.map((i) => (
                <li key={i.id} className="flex items-start justify-between gap-4 border-b border-dashed border-ink/15 pb-4 last:border-0 last:pb-0">
                  <div>
                    <p className="text-[14.5px] text-ink/80">
                      {i.quantity} × {i.product_name}
                    </p>
                    <p className="mt-0.5 text-[12px] text-ink/45">{formatNaira(i.unit_price)} each</p>
                  </div>
                  <p className="shrink-0 text-[14.5px] text-charcoal">{formatNaira(i.line_total)}</p>
                </li>
              ))}
            </ul>
            <dl className="mt-6 space-y-2 border-t border-ink/12 pt-5 text-[14px]">
              <div className="flex justify-between text-ink/60">
                <dt>Subtotal</dt>
                <dd>{formatNaira(order.subtotal)}</dd>
              </div>
              <div className="flex justify-between text-ink/60">
                <dt>{order.delivery_type === "pickup" ? "Pickup" : "Delivery"}</dt>
                <dd>{order.delivery_fee === 0 ? "Free" : formatNaira(order.delivery_fee)}</dd>
              </div>
              <div className="flex justify-between pt-2 font-serif text-[19px] text-charcoal">
                <dt>Total</dt>
                <dd>{formatNaira(order.total)}</dd>
              </div>
            </dl>
            <div className="mt-6 border-t border-ink/12 pt-5 text-[13.5px] leading-relaxed text-ink/70">
              <p>
                <span className="text-[10.5px] font-semibold uppercase tracking-[0.22em] text-ink/45">Delivering to</span>
                <br />
                {order.address}, {order.city}
              </p>
              {order.instructions && (
                <p className="mt-2">
                  <span className="text-[10.5px] font-semibold uppercase tracking-[0.22em] text-ink/45">Instructions</span>
                  <br />
                  {order.instructions}
                </p>
              )}
            </div>
          </div>

          <div>
            <h2 className="mb-8 font-serif text-[22px] text-charcoal">Order progress</h2>
            <OrderTimeline status={order.status} events={events} />
          </div>
        </div>
      </div>
    </section>
  );
}
