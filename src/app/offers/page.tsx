import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import PageHero from "@/components/layout/page-hero";
import SectionHeading from "@/components/ui/section-heading";
import ProductCard from "@/components/product/product-card";
import { getPromotions, getProducts } from "@/lib/queries";

export const metadata: Metadata = {
  title: "Special Offers",
  description:
    "Current offers at Deluxe Foods — seasonal promotions, family packages, corporate supply deals and bundle savings on premium food.",
  alternates: { canonical: "/offers" },
  openGraph: { title: "Special Offers — Deluxe Foods", images: ["/images/table_spread_2.jpg"] },
};

export default function OffersPage() {
  const promos = getPromotions();
  const featuredOffers = promos.slice(0, 2);
  const seasonal = promos.slice(2, 4);
  const more = promos.slice(4);
  const familyPacks = getProducts({ kind: "shop", categorySlug: "party-packs" });
  const bundlePicks = getProducts({ kind: "shop", bestseller: true, limit: 4 });

  return (
    <>
      <PageHero
        eyebrow="— Special Offers —"
        title="Worth celebrating, priced accordingly."
        lead="Seasonal promotions, family bundles and corporate supply deals — every offer here is real, current and explained in plain language."
        image="/images/table_spread_2.jpg"
      />

      {/* featured offers — editorial banners */}
      <section className="band-white py-20 lg:py-24">
        <div className="container-site space-y-8">
          {featuredOffers.map((p, i) => (
            <article
              key={p.slug}
              className={`grid overflow-hidden border border-ink/10 lg:grid-cols-2 ${
                i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
              }`}
            >
              <div className="img-frame relative aspect-[16/10] lg:aspect-auto lg:min-h-[380px]">
                <Image src={p.image} alt={p.title} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
                <span className="absolute left-6 top-6 bg-charcoal px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.26em] text-cream">
                  {p.tag}
                </span>
              </div>
              <div className="flex flex-col justify-center p-8 lg:p-12">
                <p className="font-serif text-[40px] italic leading-none text-brown">{p.discount_label}</p>
                <h2 className="mt-4 font-serif text-[clamp(1.6rem,3vw,2.3rem)] leading-tight text-charcoal">{p.title}</h2>
                <p className="mt-2 text-[13px] font-semibold uppercase tracking-[0.22em] text-ink/50">{p.subtitle}</p>
                <p className="mt-5 text-[15px] leading-relaxed text-muted">{p.description}</p>
                <div className="mt-7">
                  <Link href={p.cta_href} className="btn-fill">
                    {p.cta_label}
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* seasonal */}
      <section className="band-cream py-20 lg:py-24">
        <div className="container-site">
          <SectionHeading
            eyebrow="— Seasonal Promotions —"
            title="Tied to the calendar, not to tricks"
            lead="Offers that follow the season — the weekend, the family Sunday, the December rush."
          />
          <div className="mt-14 grid gap-8 md:grid-cols-2">
            {seasonal.map((p) => (
              <article key={p.slug} className="group relative overflow-hidden">
                <div className="relative aspect-[16/9]">
                  <Image
                    src={p.image}
                    alt={p.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/95 via-charcoal/40 to-transparent" aria-hidden="true" />
                  <span className="absolute right-5 top-5 bg-brown px-4 py-1.5 font-serif text-[16px] text-white">
                    {p.discount_label}
                  </span>
                </div>
                <div className="absolute inset-x-0 bottom-0 p-7">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-brown">{p.tag}</p>
                  <h3 className="mt-2 font-serif text-[26px] text-cream">{p.title}</h3>
                  <p className="mt-1 text-[13px] text-cream/70">{p.subtitle}</p>
                  <Link href={p.cta_href} className="mt-4 inline-block border-b border-brown pb-0.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-brown transition-colors hover:text-cream">
                    {p.cta_label} →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* family packages — real products */}
      <section className="band-white py-20 lg:py-24">
        <div className="container-site">
          <SectionHeading
            eyebrow="— Family & Event Packages —"
            title="Trays and packs built for gatherings"
            lead="Ready-to-serve quantities with honest per-head maths. Order as-is, or let the corporate desk tailor one for you."
          />
          <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {familyPacks.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* corporate + bundles */}
      <section className="band-beige py-20 lg:py-24">
        <div className="container-site grid gap-10 lg:grid-cols-2">
          <article className="flex flex-col justify-between border border-ink/12 bg-white p-10">
            <div>
              <p className="eyebrow justify-start">— Corporate Packages —</p>
              <h2 className="mt-4 font-serif text-[clamp(1.6rem,3vw,2.2rem)] leading-tight text-charcoal">
                Supply contracts that save you 10–20%
              </h2>
              <p className="mt-4 text-[14.5px] leading-relaxed text-muted">
                Recurring office meals, event catering and wholesale supply — priced in tiers that
                reward volume, with one invoice and a named account manager.
              </p>
              <ul className="mt-6 space-y-2.5">
                {["Weekly office lunch plans", "Event catering with tastings", "Wholesale ingredient contracts"].map((f) => (
                  <li key={f} className="flex items-center gap-3 text-[14px] text-ink/75">
                    <span className="h-1.5 w-1.5 bg-brown" aria-hidden="true" /> {f}
                  </li>
                ))}
              </ul>
            </div>
            <Link href="/corporate-orders" className="btn-fill mt-8 self-start">
              Request a Corporate Quote
            </Link>
          </article>

          <article className="flex flex-col justify-between border border-ink/12 bg-white p-10">
            <div>
              <p className="eyebrow justify-start">— Bundle & Save —</p>
              <h2 className="mt-4 font-serif text-[clamp(1.6rem,3vw,2.2rem)] leading-tight text-charcoal">
                Bestsellers that combine well
              </h2>
              <p className="mt-4 text-[14.5px] leading-relaxed text-muted">
                These four are bought together more than anything else on the site — rice for the
                shelf, spice for the grill, oil for the pot, sauce for everything.
              </p>
              <ul className="mt-6 space-y-3">
                {bundlePicks.map((p) => (
                  <li key={p.id}>
                    <Link href={`/product/${p.slug}`} className="flex items-center justify-between gap-4 border-b border-dashed border-ink/15 pb-3 text-[14px] text-ink/75 transition-colors hover:text-brown">
                      <span>{p.name}</span>
                      <span className="shrink-0 text-brown">{p.price.toLocaleString("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 })}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <Link href="/shop" className="btn-brown-ghost mt-8 self-start">
              Build Your Bundle
            </Link>
          </article>
        </div>
      </section>

      {/* remaining promos strip */}
      <section className="band-white py-16 lg:py-20">
        <div className="container-site">
          <SectionHeading eyebrow="— Also Running —" title="More offers on the stove" />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {more.map((p) => (
              <Link
                key={p.slug}
                href={p.cta_href}
                className="group flex items-center gap-6 border border-ink/10 bg-cream p-5 transition-shadow hover:shadow-lg"
              >
                <div className="img-frame relative h-24 w-32 shrink-0">
                  <Image src={p.image} alt={p.title} fill sizes="128px" className="object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-brown">{p.tag} · {p.discount_label}</p>
                  <h3 className="mt-1 font-serif text-[20px] text-charcoal transition-colors group-hover:text-brown">{p.title}</h3>
                  <p className="mt-1 line-clamp-1 text-[13px] text-muted">{p.subtitle}</p>
                </div>
                <span className="shrink-0 text-brown transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
