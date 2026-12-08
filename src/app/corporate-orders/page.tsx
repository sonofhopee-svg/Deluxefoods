import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import PageHero from "@/components/layout/page-hero";
import SectionHeading from "@/components/ui/section-heading";
import { CorporateEnquiryForm } from "@/components/forms/enquiry-forms";
import { formatNaira } from "@/lib/format";

export const metadata: Metadata = {
  title: "Corporate & Catering",
  description:
    "Corporate catering, office meal supply, wholesale food supply and bulk ordering by Deluxe Foods. Request a tailored quote for your organisation or event.",
  alternates: { canonical: "/corporate-orders" },
  openGraph: { title: "Corporate & Catering — Deluxe Foods", images: ["/images/catering_1.jpg"] },
};

const SERVICES = [
  {
    title: "Corporate Catering",
    copy: "Boardroom lunches, conferences, launches and end-of-year parties — menus planned with you, served hot, cleared away quietly.",
    img: "/images/catering_1.jpg",
  },
  {
    title: "Office Meal Supply",
    copy: "Weekly or daily staff meals on a supply plan: fixed pricing, rotating menus, one invoice at month end.",
    img: "/images/party_tray_3.jpg",
  },
  {
    title: "Wholesale Food Supply",
    copy: "Ingredients and prepared packs for restaurants, hotels, canteens and retailers — batch-documented and cold-chain handled.",
    img: "/images/spices_1.jpg",
  },
  {
    title: "Bulk & Event Ordering",
    copy: "Trays, packs and party quantities for weddings, owambe, retreats and family gatherings, with delivery windows you choose.",
    img: "/images/party_tray_2.jpg",
  },
];

const PACKAGES = [
  {
    name: "The Office Plan",
    price: "From " + formatNaira(65000),
    unit: "per week",
    intro: "A recurring lunch programme for teams of 10–100.",
    features: [
      "Rotating weekly menu agreed in advance",
      "Delivered in labelled individual boxes",
      "One consolidated monthly invoice",
      "Named account manager",
    ],
    highlight: false,
  },
  {
    name: "The Event Desk",
    price: "Custom quote",
    unit: "per event",
    intro: "Full event catering from 30 to 1,000+ guests.",
    features: [
      "Menu tasting for confirmed bookings",
      "Servers, chafing setup and clearance",
      "Live grill and drinks stations optional",
      "Second quoted option for every menu",
    ],
    highlight: true,
  },
  {
    name: "The Supply Contract",
    price: "Tiered pricing",
    unit: "per month",
    intro: "Wholesale ingredients on scheduled deliveries.",
    features: [
      "Locked pricing bands (10–20% off retail)",
      "Batch documents with every delivery",
      "Cold-chain or ambient as required",
      "Monthly reconciliation statement",
    ],
    highlight: false,
  },
];

export default function CorporateOrdersPage() {
  return (
    <>
      <PageHero
        eyebrow="— Corporate & Catering —"
        title="Food for teams, events and businesses."
        lead="One desk for every order too big (or too important) for a checkout button — planned, priced and delivered properly."
        image="/images/catering_1.jpg"
      />

      {/* services */}
      <section className="band-white py-20 lg:py-28">
        <div className="container-site">
          <SectionHeading
            eyebrow="— What We Handle —"
            title="Four desks, one standard"
            lead="The same kitchen and supply chain that runs our restaurant and shop, organised for organisations."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {SERVICES.map((s, i) => (
              <article key={s.title} className="group grid overflow-hidden border border-ink/10 bg-white sm:grid-cols-[42%_1fr]">
                <div className="img-frame relative aspect-[4/3] sm:aspect-auto">
                  <Image
                    src={s.img}
                    alt={s.title}
                    fill={false}
                    width={800}
                    height={600}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-7 lg:p-8">
                  <span className="font-serif text-[15px] italic text-brown">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-1.5 font-serif text-[23px] text-charcoal">{s.title}</h3>
                  <p className="mt-2.5 text-[14px] leading-relaxed text-muted">{s.copy}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* packages */}
      <section className="band-cream py-20 lg:py-28">
        <div className="container-site">
          <SectionHeading
            eyebrow="— Business Packages —"
            title="Structured supply, honest pricing"
            lead="Choose a starting point — every package is then tailored to your numbers before anything is signed."
          />
          <div className="mt-14 grid gap-8 lg:grid-cols-3">
            {PACKAGES.map((p) => (
              <article
                key={p.name}
                className={`relative flex flex-col border p-9 ${
                  p.highlight ? "border-brown bg-charcoal text-cream shadow-2xl" : "border-ink/12 bg-white"
                }`}
              >
                {p.highlight && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-brown px-4 py-1.5 text-[9.5px] font-semibold uppercase tracking-[0.26em] text-white">
                    Most Requested
                  </span>
                )}
                <h3 className={`font-serif text-[24px] ${p.highlight ? "text-cream" : "text-charcoal"}`}>{p.name}</h3>
                <p className={`mt-2 text-[13.5px] leading-relaxed ${p.highlight ? "text-cream/65" : "text-muted"}`}>{p.intro}</p>
                <p className="mt-6 border-y border-dashed border-cream/20 py-5">
                  <span className={`font-serif text-[26px] ${p.highlight ? "text-brown" : "text-brown"}`}>{p.price}</span>
                  <span className={`ml-2 text-[11px] uppercase tracking-[0.18em] ${p.highlight ? "text-cream/50" : "text-ink/40"}`}>
                    {p.unit}
                  </span>
                </p>
                <ul className="mt-6 flex-1 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className={`flex items-start gap-3 text-[14px] ${p.highlight ? "text-cream/80" : "text-ink/75"}`}>
                      <span className="mt-1 flex h-4.5 w-4.5 shrink-0 items-center justify-center bg-brown text-white" aria-hidden="true">
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                          <path d="M20 6 9 17l-5-5" />
                        </svg>
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href="#quote"
                  className={`mt-8 ${p.highlight ? "btn-fill w-full" : "btn-brown-ghost w-full"}`}
                >
                  Start Here
                </Link>
              </article>
            ))}
          </div>
          <p className="mt-10 text-center text-[12.5px] text-ink/45">
            For retail quantities, browse the{" "}
            <Link href="/shop" className="link-underline">
              online shop
            </Link>{" "}
            instead — bulk discounts above apply from 50 units per item.
          </p>
        </div>
      </section>

      {/* process */}
      <section className="band-white py-20 lg:py-24">
        <div className="container-site">
          <SectionHeading eyebrow="— How It Works —" title="From enquiry to invoice" />
          <div className="mt-12 grid gap-px border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Tell us the brief", "Numbers, dates, location and preferences — the form below takes two minutes."],
              ["Receive a written quote", "A named manager replies with menu options and line-item pricing."],
              ["Confirm & schedule", "Approve the menu; we lock your delivery windows and logistics."],
              ["We deliver & report", "You get delivery confirmations and one clean invoice at the end of the period."],
            ].map(([t, c], i) => (
              <div key={t} className="bg-white p-8">
                <span className="font-serif text-[30px] italic text-brown">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 font-serif text-[20px] text-charcoal">{t}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-muted">{c}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* quote form */}
      <section id="quote" className="band-beige scroll-mt-24 py-20 lg:py-24">
        <div className="container-site grid gap-12 lg:grid-cols-5 lg:gap-16">
          <div className="lg:col-span-2">
            <p className="eyebrow justify-start">— Corporate Enquiry —</p>
            <h2 className="mt-5 text-[clamp(1.9rem,4vw,2.9rem)] font-medium leading-[1.15] text-charcoal">
              Tell us what you need. <span className="italic text-brown">We will quote it properly.</span>
            </h2>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-muted">
              Every enquiry reaches a named account manager — not a shared inbox. Expect a
              response within one business day, with real menu options and real prices.
            </p>
            <div className="img-frame relative mt-10 hidden aspect-[4/3] lg:block">
              <Image src="/images/catering_3.jpg" alt="A Deluxe Foods event spread" fill sizes="40vw" className="object-cover" />
            </div>
          </div>
          <div className="lg:col-span-3">
            <div className="border border-ink/10 bg-white p-7 sm:p-10">
              <CorporateEnquiryForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
