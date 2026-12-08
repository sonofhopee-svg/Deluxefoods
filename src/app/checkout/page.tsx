"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/components/cart/cart-provider";
import { formatNaira } from "@/lib/format";

type PaymentMethod = "paystack" | "flutterwave" | "pay_on_delivery";

const PAYMENT_OPTIONS: { id: PaymentMethod; name: string; blurb: string }[] = [
  { id: "pay_on_delivery", name: "Pay on Delivery", blurb: "Cash or card at your door, after you have seen the order." },
  { id: "paystack", name: "Paystack", blurb: "Card, bank transfer and USSD — processed on Paystack's secure page." },
  { id: "flutterwave", name: "Flutterwave", blurb: "Card and bank payments on Flutterwave's secure page." },
];

export default function CheckoutPage() {
  const { items, hydrated, subtotal, deliveryFee, total, clear } = useCart();
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [prefill, setPrefill] = useState<{ name?: string; email?: string; phone?: string }>({});

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    instructions: "",
  });
  const [deliveryType, setDeliveryType] = useState<"delivery" | "pickup">("delivery");
  const [payment, setPayment] = useState<PaymentMethod>("pay_on_delivery");

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((d) => {
        if (d.user) {
          setPrefill({ name: d.user.name, email: d.user.email });
          setForm((f) => ({ ...f, name: f.name || d.user.name, email: f.email || d.user.email }));
        }
      })
      .catch(() => {});
  }, []);

  const effectiveFee = deliveryType === "pickup" ? 0 : deliveryFee;
  const effectiveTotal = subtotal + effectiveFee;

  if (!hydrated) {
    return (
      <div className="container-site py-32 text-center text-ink/40">
        <p className="font-serif text-[22px]">Loading checkout…</p>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <section className="band-cream py-24 lg:py-32">
        <div className="container-site text-center">
          <h1 className="font-serif text-[clamp(1.8rem,4vw,2.6rem)] text-charcoal">Nothing to check out yet.</h1>
          <p className="mx-auto mt-3 max-w-md text-[14.5px] text-muted">
            Your basket is empty — add something delicious first.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/menu" className="btn-fill">Browse the Menu</Link>
            <Link href="/shop" className="btn-brown-ghost">Visit the Shop</Link>
          </div>
        </div>
      </section>
    );
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((i) => ({ productId: i.productId, qty: i.qty })),
          customer: {
            name: form.name,
            email: form.email,
            phone: form.phone,
            address: deliveryType === "pickup" ? "Pickup at our location" : form.address,
            city: deliveryType === "pickup" ? "—" : form.city,
            instructions: form.instructions,
          },
          deliveryType,
          paymentMethod: payment,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error ?? "We could not place your order — please review your details.");
        setSubmitting(false);
        return;
      }
      if (data.paymentUrl) {
        // Provider-hosted payment page (Paystack / Flutterwave). No card data
        // is collected on this site; verification happens server-side.
        clear();
        window.location.href = data.paymentUrl;
        return;
      }
      clear();
      router.push(`/order-confirmation/${data.orderId}`);
    } catch {
      setError("Network error — please check your connection and try again.");
      setSubmitting(false);
    }
  }

  return (
    <section className="band-cream py-14 lg:py-20">
      <div className="container-site">
        <p className="eyebrow justify-start">— Checkout —</p>
        <h1 className="mt-4 font-serif text-[clamp(2rem,4vw,2.9rem)] text-charcoal">
          Almost at the good part.
        </h1>

        <form onSubmit={onSubmit} className="mt-10 grid gap-10 lg:grid-cols-[1fr_400px] lg:gap-14" noValidate={false}>
          <div className="space-y-10">
            {/* contact */}
            <fieldset className="border border-ink/12 bg-white p-7 sm:p-9">
              <legend className="px-3 font-serif text-[20px] text-charcoal">1 · Your details</legend>
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="ck-name" className="label-field">Full Name *</label>
                  <input id="ck-name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input-field" autoComplete="name" />
                </div>
                <div>
                  <label htmlFor="ck-email" className="label-field">Email *</label>
                  <input id="ck-email" required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="input-field" autoComplete="email" />
                </div>
                <div>
                  <label htmlFor="ck-phone" className="label-field">Phone Number *</label>
                  <input id="ck-phone" required type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="input-field" autoComplete="tel" placeholder="+234 …" />
                </div>
                <div>
                  <label htmlFor="ck-city" className="label-field">City *</label>
                  <input id="ck-city" required disabled={deliveryType === "pickup"} value={deliveryType === "pickup" ? "—" : form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} className="input-field disabled:bg-cream disabled:text-ink/40" autoComplete="address-level2" />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="ck-address" className="label-field">{deliveryType === "pickup" ? "Pickup — no address needed" : "Delivery Address *"}</label>
                  <textarea id="ck-address" required={deliveryType === "delivery"} disabled={deliveryType === "pickup"} rows={2} value={deliveryType === "pickup" ? "Pickup at our location" : form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className="input-field resize-y disabled:bg-cream disabled:text-ink/40" autoComplete="street-address" placeholder="Street, house number, landmark…" />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="ck-instructions" className="label-field">Delivery Instructions (optional)</label>
                  <input id="ck-instructions" value={form.instructions} onChange={(e) => setForm({ ...form, instructions: e.target.value })} className="input-field" placeholder="Gate code, best time, leave with the concierge…" />
                </div>
              </div>
            </fieldset>

            {/* delivery type */}
            <fieldset className="border border-ink/12 bg-white p-7 sm:p-9">
              <legend className="px-3 font-serif text-[20px] text-charcoal">2 · How should we get it to you?</legend>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {(
                  [
                    ["delivery", "Deliver to me", "Tracked delivery — fee shown in the summary."],
                    ["pickup", "I will pick it up", "Collect at our location — no delivery fee."],
                  ] as const
                ).map(([id, t, c]) => (
                  <label
                    key={id}
                    className={`flex cursor-pointer items-start gap-4 border p-5 transition-colors ${
                      deliveryType === id ? "border-brown bg-cream" : "border-ink/15 hover:border-ink/30"
                    }`}
                  >
                    <input
                      type="radio"
                      name="deliveryType"
                      checked={deliveryType === id}
                      onChange={() => setDeliveryType(id)}
                      className="mt-1 h-4 w-4 accent-[#A98770]"
                    />
                    <span>
                      <span className="block font-serif text-[17px] text-charcoal">{t}</span>
                      <span className="mt-0.5 block text-[12.5px] text-muted">{c}</span>
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            {/* payment */}
            <fieldset className="border border-ink/12 bg-white p-7 sm:p-9">
              <legend className="px-3 font-serif text-[20px] text-charcoal">3 · Payment</legend>
              <div className="mt-5 space-y-4">
                {PAYMENT_OPTIONS.map((p) => (
                  <label
                    key={p.id}
                    className={`flex cursor-pointer items-start gap-4 border p-5 transition-colors ${
                      payment === p.id ? "border-brown bg-cream" : "border-ink/15 hover:border-ink/30"
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      checked={payment === p.id}
                      onChange={() => setPayment(p.id)}
                      className="mt-1 h-4 w-4 accent-[#A98770]"
                    />
                    <span>
                      <span className="block font-serif text-[17px] text-charcoal">{p.name}</span>
                      <span className="mt-0.5 block text-[12.5px] text-muted">{p.blurb}</span>
                    </span>
                  </label>
                ))}
              </div>
              {payment !== "pay_on_delivery" && (
                <p className="mt-5 border-l-2 border-brown bg-cream px-5 py-3.5 text-[12.5px] leading-relaxed text-ink/70">
                  You will be redirected to the provider&rsquo;s secure payment page — we never see
                  or store your card details. Every payment is verified server-side before your
                  order is marked paid. If online payment is not yet active for this store, our
                  team will contact you to complete payment — your order is still recorded.
                </p>
              )}
            </fieldset>
          </div>

          {/* summary */}
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="border border-ink/12 bg-white p-8">
              <h2 className="font-serif text-[22px] text-charcoal">Order Summary</h2>
              <ul className="mt-6 max-h-72 space-y-4 overflow-y-auto pr-1">
                {items.map((i) => (
                  <li key={i.productId} className="flex items-center gap-3">
                    <div className="img-frame relative h-14 w-14 shrink-0">
                      <Image src={i.image} alt={i.name} fill sizes="56px" className="object-cover" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[13.5px] text-ink/80">{i.name}</p>
                      <p className="text-[12px] text-ink/45">Qty {i.qty} · {formatNaira(i.price)}</p>
                    </div>
                    <p className="shrink-0 text-[13.5px] text-charcoal">{formatNaira(i.price * i.qty)}</p>
                  </li>
                ))}
              </ul>
              <dl className="mt-6 space-y-2.5 border-t border-ink/12 pt-5 text-[14px]">
                <div className="flex justify-between">
                  <dt className="text-ink/60">Subtotal</dt>
                  <dd>{formatNaira(subtotal)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-ink/60">{deliveryType === "pickup" ? "Pickup" : "Delivery fee"}</dt>
                  <dd>{effectiveFee === 0 ? "Free" : formatNaira(effectiveFee)}</dd>
                </div>
              </dl>
              <div className="mt-5 flex items-baseline justify-between border-t border-ink/15 pt-5">
                <span className="text-[12px] font-semibold uppercase tracking-[0.22em] text-ink/50">Total</span>
                <span className="font-serif text-[26px] text-charcoal">{formatNaira(effectiveTotal)}</span>
              </div>

              {error && (
                <p role="alert" className="mt-5 border border-red-200 bg-red-50 px-4 py-3 text-[13.5px] text-red-700">
                  {error}
                </p>
              )}

              <button type="submit" disabled={submitting} className="btn-fill mt-7 w-full disabled:cursor-wait disabled:opacity-70">
                {submitting ? "Placing Order…" : payment === "pay_on_delivery" ? "Place Order" : "Place Order & Pay"}
              </button>
              <p className="mt-4 text-center text-[11.5px] leading-relaxed text-ink/45">
                By placing this order you agree to our delivery terms. You will receive an order
                number you can track on this site.
              </p>
              {prefill.email && (
                <p className="mt-2 text-center text-[11px] text-ink/40">Ordering as {prefill.email}</p>
              )}
            </div>
          </aside>
        </form>
      </div>
    </section>
  );
}
