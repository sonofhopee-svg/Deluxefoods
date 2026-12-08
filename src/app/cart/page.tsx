"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/components/cart/cart-provider";
import { DELIVERY, formatNaira } from "@/lib/format";

export default function CartPage() {
  const { items, hydrated, subtotal, deliveryFee, total, setQty, remove, clear, count } = useCart();

  if (!hydrated) {
    return (
      <div className="container-site py-32 text-center text-ink/40">
        <p className="font-serif text-[22px]">Loading your basket…</p>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <section className="band-cream py-24 lg:py-32">
        <div className="container-site text-center">
          <svg width="54" height="54" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" className="mx-auto text-brown" aria-hidden="true">
            <circle cx="9" cy="21" r="1.5" />
            <circle cx="19" cy="21" r="1.5" />
            <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57L23 6H5.12" />
          </svg>
          <h1 className="mt-6 font-serif text-[clamp(1.8rem,4vw,2.6rem)] text-charcoal">Your basket is empty.</h1>
          <p className="mx-auto mt-3 max-w-md text-[14.5px] leading-relaxed text-muted">
            Nothing in here yet — the jollof is smoking and the shelves are full, so let us fix that.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/menu" className="btn-fill">
              Browse the Menu
            </Link>
            <Link href="/shop" className="btn-brown-ghost">
              Visit the Shop
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const toFree = DELIVERY.freeThreshold - subtotal;

  return (
    <section className="band-cream py-14 lg:py-20">
      <div className="container-site">
        <p className="eyebrow justify-start">— Your Basket —</p>
        <h1 className="mt-4 font-serif text-[clamp(2rem,4vw,2.9rem)] text-charcoal">
          Review your order <span className="italic text-brown">({count} item{count === 1 ? "" : "s"})</span>
        </h1>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_380px] lg:gap-14">
          {/* line items */}
          <div>
            <div className="hidden border-b border-ink/15 pb-3 text-[10.5px] font-semibold uppercase tracking-[0.22em] text-ink/45 sm:grid sm:grid-cols-[1fr_120px_100px_40px] sm:gap-4">
              <span>Item</span>
              <span className="text-center">Quantity</span>
              <span className="text-right">Total</span>
              <span />
            </div>
            <ul>
              {items.map((i) => (
                <li key={i.productId} className="grid grid-cols-[1fr] gap-4 border-b border-dashed border-ink/15 py-6 sm:grid-cols-[1fr_120px_100px_40px] sm:items-center sm:gap-4">
                  <div className="flex items-center gap-4">
                    <Link href={`/product/${i.slug}`} className="img-frame relative h-20 w-20 shrink-0">
                      <Image src={i.image} alt={i.name} fill sizes="80px" className="object-cover" />
                    </Link>
                    <div className="min-w-0">
                      <Link href={`/product/${i.slug}`} className="font-serif text-[18px] leading-snug text-charcoal transition-colors hover:text-brown">
                        {i.name}
                      </Link>
                      <p className="mt-1 text-[12.5px] text-ink/50">
                        {formatNaira(i.price)} <span className="text-ink/35">/ {i.unit}</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center sm:justify-center">
                    <div className="flex items-center border border-ink/20 bg-white">
                      <button
                        onClick={() => setQty(i.productId, i.qty - 1)}
                        className="flex h-10 w-9 items-center justify-center text-ink/60 transition-colors hover:bg-cream hover:text-brown"
                        aria-label={`Reduce ${i.name} quantity`}
                      >
                        −
                      </button>
                      <span className="w-8 text-center text-[14px] font-semibold">{i.qty}</span>
                      <button
                        onClick={() => setQty(i.productId, i.qty + 1)}
                        className="flex h-10 w-9 items-center justify-center text-ink/60 transition-colors hover:bg-cream hover:text-brown"
                        aria-label={`Increase ${i.name} quantity`}
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <p className="font-serif text-[17px] text-charcoal sm:text-right">{formatNaira(i.price * i.qty)}</p>

                  <button
                    onClick={() => remove(i.productId)}
                    className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink/40 transition-colors hover:text-red-600 sm:text-right"
                    aria-label={`Remove ${i.name} from cart`}
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-6">
              <button onClick={clear} className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink/40 transition-colors hover:text-red-600">
                Clear Basket
              </button>
              <Link href="/shop" className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brown hover:text-brown-dark">
                ← Continue Shopping
              </Link>
            </div>
          </div>

          {/* summary */}
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="border border-ink/12 bg-white p-8">
              <h2 className="font-serif text-[22px] text-charcoal">Order Summary</h2>
              <dl className="mt-6 space-y-3 text-[14px]">
                <div className="flex justify-between">
                  <dt className="text-ink/60">Subtotal</dt>
                  <dd className="text-charcoal">{formatNaira(subtotal)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-ink/60">Delivery fee</dt>
                  <dd className="text-charcoal">{deliveryFee === 0 ? "Free" : formatNaira(deliveryFee)}</dd>
                </div>
              </dl>
              {toFree > 0 && (
                <div className="mt-5 border border-dashed border-brown/50 bg-cream px-4 py-3">
                  <p className="text-[12.5px] leading-relaxed text-ink/70">
                    Add <strong className="text-brown">{formatNaira(toFree)}</strong> more to unlock
                    free delivery.
                  </p>
                  <div className="mt-2 h-1 w-full bg-ink/10">
                    <div
                      className="h-1 bg-brown transition-all"
                      style={{ width: `${Math.min(100, (subtotal / DELIVERY.freeThreshold) * 100)}%` }}
                    />
                  </div>
                </div>
              )}
              <div className="mt-6 flex items-baseline justify-between border-t border-ink/15 pt-5">
                <span className="text-[12px] font-semibold uppercase tracking-[0.22em] text-ink/50">Total</span>
                <span className="font-serif text-[26px] text-charcoal">{formatNaira(total)}</span>
              </div>
              <Link href="/checkout" className="btn-fill mt-7 w-full">
                Proceed to Checkout
              </Link>
              <p className="mt-4 text-center text-[11.5px] leading-relaxed text-ink/45">
                Secure checkout · Paystack & Flutterwave verified server-side · Or pay on delivery
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
