import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import PageHero from "@/components/layout/page-hero";
import SectionHeading from "@/components/ui/section-heading";
import { LogisticsQuoteForm } from "@/components/forms/enquiry-forms";
import { DELIVERY, formatNaira } from "@/lib/format";

export const metadata: Metadata = {
  title: "Delivery & Logistics",
  description:
    "Food delivery, bulk food distribution and business supply logistics by Deluxe Foods — tracked orders, cold-chain handling and confirmed delivery areas. Request a logistics quote.",
  alternates: { canonical: "/delivery-logistics" },
  openGraph: { title: "Delivery & Logistics — Deluxe Foods", images: ["/images/van_3.jpg"] },
};

const PROCESS = [
  ["Order & confirm", "Every order — retail or bulk — is confirmed with a written summary before anything moves."],
  ["Prepare & pack", "Hot food is sealed hot; frozen and chilled goods travel in insulated cold-chain packaging."],
  ["Dispatch & track", "Your order status updates live — dispatched, out for delivery, delivered — with timestamps."],
  ["Deliver & sign off", "The rider confirms hand-off; anything wrong is corrected on the spot, in writing."],
];

export default function DeliveryLogisticsPage() {
  return (
    <>
      <PageHero
        eyebrow="— Delivery & Logistics —"
        title="From our kitchen floor to yours — tracked all the way."
        lead="Restaurant delivery for families, scheduled supply for businesses, and bulk distribution for trade buyers."
        image="/images/van_3.jpg"
      />

      {/* three services */}
      <section className="band-white py-20 lg:py-28">
        <div className="container-site">
          <SectionHeading
            eyebrow="— What We Move —"
            title="Three lanes, one fleet"
            lead="Whether it is tonight's dinner or next month's supply contract, the same tracking discipline applies."
          />
          <div className="mt-14 grid gap-8 lg:grid-cols-3">
            {[
              {
                img: "/images/delivery_bike_1.jpg",
                title: "Restaurant & Home Delivery",
                copy: "Meals and groceries delivered from the shop and kitchen, with a live status timeline for every order.",
                points: ["Flat delivery fee " + formatNaira(DELIVERY.fee), `Free above ${formatNaira(DELIVERY.freeThreshold)}`, "Track any order by number"],
              },
              {
                img: "/images/party_tray_2.jpg",
                title: "Bulk Food Distribution",
                copy: "Party trays, wholesale packs and pallet-quantities moved on scheduled runs for buyers and retailers.",
                points: ["Scheduled windows", "Batch documents included", "Volume pricing tiers"],
              },
              {
                img: "/images/van_1.jpg",
                title: "Business & Restaurant Supply",
                copy: "Recurring ingredient and prepared-pack supply for hotels, restaurants and canteens, with cold-chain handling.",
                points: ["Cold-chain capable", "Named logistics contact", "Monthly reconciliation"],
              },
            ].map((s) => (
              <article key={s.title} className="border border-ink/10 bg-white">
                <div className="img-frame relative aspect-[16/10]">
                  <Image src={s.img} alt={s.title} fill sizes="(max-width: 1024px) 100vw, 33vw" className="object-cover" />
                </div>
                <div className="p-8">
                  <h3 className="font-serif text-[23px] text-charcoal">{s.title}</h3>
                  <p className="mt-3 text-[14px] leading-relaxed text-muted">{s.copy}</p>
                  <ul className="mt-5 space-y-2.5 border-t border-dashed border-ink/15 pt-5">
                    {s.points.map((pt) => (
                      <li key={pt} className="flex items-center gap-3 text-[13.5px] text-ink/75">
                        <span className="h-1.5 w-1.5 bg-brown" aria-hidden="true" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* process — dark */}
      <section className="relative overflow-hidden py-24 lg:py-28">
        <Image src="/images/delivery_bike_2.jpg" alt="" fill sizes="100vw" className="object-cover opacity-25" />
        <div className="absolute inset-0 bg-charcoal/90" aria-hidden="true" />
        <div className="container-site relative z-10">
          <SectionHeading
            eyebrow="— The Delivery Process —"
            title="Four steps, fully visible"
            light
            lead="No mystery windows, no silent failures. You always know which step your order is on."
          />
          <div className="mt-14 grid gap-px border border-cream/12 bg-cream/10 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS.map(([t, c], i) => (
              <div key={t} className="bg-charcoal/85 p-8 backdrop-blur-sm">
                <span className="font-serif text-[30px] italic text-brown">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 font-serif text-[20px] text-cream">{t}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-cream/60">{c}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link href="/track-order" className="btn-fill">
              Track an Existing Order
            </Link>
          </div>
        </div>
      </section>

      {/* coverage — honest */}
      <section className="band-cream py-20 lg:py-28">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="eyebrow justify-start">— Delivery Coverage —</p>
            <h2 className="mt-5 text-[clamp(1.9rem,4vw,3rem)] font-medium leading-[1.15] text-charcoal">
              We confirm coverage, <span className="italic text-brown">not guesses.</span>
            </h2>
            <div className="mt-6 space-y-5 text-[15px] leading-relaxed text-muted">
              <p>
                We would rather confirm your area in writing than promise a map we cannot keep.
                Delivery availability and fees depend on your location, the size of the order and
                the day of the week — so we confirm all three with you at checkout or when we
                quote, before any payment is captured.
              </p>
              <p>
                For business and bulk deliveries, our logistics desk plans routes around your
                schedule: fixed weekly windows for recurring supply, and dedicated runs for large
                one-off movements.
              </p>
            </div>
            <ul className="mt-8 space-y-4">
              {[
                `Standard delivery fee ${formatNaira(DELIVERY.fee)} — free on orders above ${formatNaira(DELIVERY.freeThreshold)}`,
                "Every retail order shows its live status on the tracking page",
                "Cold-chain packing for frozen and chilled items",
                "Bulk and contract deliveries are scheduled, not guessed",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-[14.5px] text-ink/80">
                  <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center bg-brown text-white" aria-hidden="true">
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="img-frame relative aspect-[4/3]">
            <Image
              src="/images/delivery_bike_3.jpg"
              alt="A Deluxe Foods delivery rider on the road"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute -left-6 -top-6 -z-10 hidden h-full w-full border border-brown/40 lg:block" aria-hidden="true" />
          </div>
        </div>
      </section>

      {/* logistics quote form */}
      <section id="quote" className="band-white scroll-mt-24 py-20 lg:py-24">
        <div className="container-site grid gap-12 lg:grid-cols-5 lg:gap-16">
          <div className="lg:col-span-2">
            <p className="eyebrow justify-start">— Logistics Quote —</p>
            <h2 className="mt-5 text-[clamp(1.9rem,4vw,2.9rem)] font-medium leading-[1.15] text-charcoal">
              Tell us what needs to move. <span className="italic text-brown">We will confirm coverage first.</span>
            </h2>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-muted">
              Send the area, the volume and the frequency. Our logistics desk replies with a
              written confirmation of coverage and a line-item quote — no obligations attached.
            </p>
            <div className="mt-10 border-l-2 border-brown bg-cream p-6">
              <p className="text-[13.5px] leading-relaxed text-ink/70">
                <strong className="text-charcoal">A note on honesty:</strong> we do not publish a
                coverage map we cannot stand behind. Until we confirm your area in writing, treat
                every timeline and fee as provisional.
              </p>
            </div>
          </div>
          <div className="lg:col-span-3">
            <div className="border border-ink/10 bg-white p-7 sm:p-10">
              <LogisticsQuoteForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
