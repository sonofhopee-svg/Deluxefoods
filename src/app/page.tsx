import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import SectionHeading from "@/components/ui/section-heading";
import MenuItemRow from "@/components/product/menu-item-row";
import ProductCard from "@/components/product/product-card";
import TestimonialSlider from "@/components/ui/testimonial-slider";
import { getProducts, getPromotions } from "@/lib/queries";
import { formatNaira, SITE } from "@/lib/format";

export const metadata: Metadata = {
  title: "Deluxe Foods — Premium Restaurant, Online Food Market & Delivery",
  description:
    "Welcome to Deluxe Foods: signature dishes, party-grade jollof, corporate catering and a fully stocked online food market with tracked delivery across Nigeria.",
  alternates: { canonical: "/" },
};

export default async function HomePage() {
  const featured = getProducts({ featured: true, kind: "menu", limit: 3 });
  const menuPreview = getProducts({ kind: "menu", sort: "featured", limit: 8 });
  const shopPicks = getProducts({ kind: "shop", bestseller: true, limit: 4 });
  const promos = getPromotions();
  const heroPromo = promos[0];

  const restaurantJsonLd = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: "Deluxe Foods",
    url: SITE.url,
    telephone: SITE.phone,
    servesCuisine: ["Nigerian", "Continental", "Grills", "Seafood"],
    priceRange: "₦₦",
    address: { "@type": "PostalAddress", addressCountry: "NG" },
    openingHours: ["Mo-Fr 11:00-22:00", "Sa 11:00-23:00", "Su 12:00-21:00"],
    acceptsReservations: "True",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantJsonLd) }} />

      {/* ── 1 · HERO — dark split, image bleeding right ─────────────────── */}
      <section className="relative bg-charcoal">
        <div className="grid lg:min-h-screen lg:grid-cols-2">
          <div className="order-2 flex flex-col justify-center px-5 py-16 sm:px-8 lg:order-1 lg:px-12 xl:pl-20">
            <div className="mx-auto w-full max-w-xl">
              <p className="eyebrow justify-start">Fine Dining · Online Orders · Supply</p>
              <h1 className="mt-6 text-[clamp(2.6rem,5.4vw,4.6rem)] font-medium leading-[1.07] text-cream">
                Exceptional food,
                <br />
                <span className="italic text-brown">from our kitchen</span>
                <br />
                to Nigeria&rsquo;s tables.
              </h1>
              <p className="mt-6 max-w-md text-[15.5px] leading-relaxed text-cream/65">
                Deluxe Foods is a restaurant, an online food market and a supply company in one.
                Dine with us, order for the family, or stock your business — everything carries
                the same kitchen, the same standards, the same care.
              </p>
              <div className="mt-9 flex flex-wrap gap-4">
                <Link href="/shop" className="btn-fill">
                  Order Online
                </Link>
                <Link href="/menu" className="btn-ghost">
                  View Our Menu
                </Link>
              </div>
              <div className="mt-12 flex flex-wrap gap-x-10 gap-y-3 border-t border-cream/10 pt-7">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-brown">Open Hours</p>
                  <p className="mt-1.5 text-[14px] text-cream/70">Mon – Sat · 11AM – 11PM</p>
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-brown">Sunday</p>
                  <p className="mt-1.5 text-[14px] text-cream/70">12PM – 9PM</p>
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-brown">Reservations</p>
                  <a href={SITE.phoneHref} className="mt-1.5 block text-[14px] text-cream/70 transition-colors hover:text-brown">
                    {SITE.phone}
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="relative order-1 min-h-[62vh] lg:order-2 lg:min-h-full">
            <Image
              src="/images/hero_dish_2.jpg"
              alt="A signature Deluxe Foods dish, plated and photographed from above"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-charcoal/70 via-charcoal/10 to-transparent" aria-hidden="true" />
          </div>
        </div>
      </section>

      {/* ── 2 · WELCOME / OUR STORY — editorial split ───────────────────── */}
      <section className="band-white py-20 lg:py-28">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="relative">
            <div className="img-frame relative aspect-[4/5] max-w-[520px]">
              <Image
                src="/images/interior_1.jpg"
                alt="The warm dining room at Deluxe Foods"
                fill
                sizes="(max-width: 1024px) 100vw, 520px"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -right-4 hidden w-[46%] border-[10px] border-white sm:block lg:-right-8">
              <div className="img-frame relative aspect-square">
                <Image
                  src="/images/waiter_1.jpg"
                  alt="Service at the Deluxe Foods table"
                  fill
                  sizes="240px"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="absolute -left-4 -top-4 -z-10 hidden h-full w-full border border-brown/40 sm:block lg:-left-8 lg:-top-8" aria-hidden="true" />
          </div>

          <div>
            <p className="eyebrow justify-start">— Welcome —</p>
            <h2 className="mt-5 text-[clamp(1.9rem,4vw,3rem)] font-medium leading-[1.15] text-charcoal">
              A table worth gathering around, <span className="italic text-brown">every single day.</span>
            </h2>
            <div className="mt-6 grid gap-5 text-[15px] leading-relaxed text-muted sm:grid-cols-2">
              <p>
                Deluxe Foods began with one conviction: that the food Nigerians love — smoky
                jollof, proper pepper soup, charcoal grills — deserves the polish of fine dining
                and the reach of modern delivery.
              </p>
              <p>
                Today we cook for families on a quiet Sunday, offices on a busy Friday, and
                businesses that need premium supply they can plan around. One kitchen, one
                standard, every plate.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Link href="/about" className="btn-fill">
                Our Story
              </Link>
              <p className="font-serif text-[20px] italic text-brown">— The Deluxe Kitchen</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3 · FEATURED CATEGORIES — three dark image tiles ────────────── */}
      <section className="band-cream py-20 lg:py-28">
        <div className="container-site">
          <SectionHeading
            eyebrow="— What We Do —"
            title="Three ways to enjoy Deluxe"
            lead="Whether it is a slow dinner, a stocked pantry or a corporate event, the same kitchen stands behind every plate and parcel."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {[
              {
                img: "/images/waiter_2.jpg",
                title: "Fine Dining",
                copy: "Chef-led Nigerian and continental plates, served in a warm room.",
                href: "/menu",
                alt: "A server presenting a plated dish at Deluxe Foods",
              },
              {
                img: "/images/grocery_bag_2.jpg",
                title: "Online Market",
                copy: "Rice, spices, oils, proteins and drinks — delivered to your door.",
                href: "/shop",
                alt: "A paper bag filled with Deluxe Foods groceries",
              },
              {
                img: "/images/catering_2.jpg",
                title: "Corporate & Catering",
                copy: "Office lunches, events and wholesale supply, planned properly.",
                href: "/corporate-orders",
                alt: "A corporate catering buffet laid out by Deluxe Foods",
              },
            ].map((c) => (
              <Link key={c.href} href={c.href} className="group relative block overflow-hidden">
                <div className="relative aspect-[3/4]">
                  <Image
                    src={c.img}
                    alt={c.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/30 to-transparent" aria-hidden="true" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-7">
                  <h3 className="font-serif text-[26px] text-cream">{c.title}</h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-cream/70">{c.copy}</p>
                  <span className="mt-4 inline-block border-b border-brown pb-1 text-[10.5px] font-semibold uppercase tracking-[0.28em] text-brown transition-colors group-hover:text-cream">
                    View More
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4 · MENU PREVIEW — two-column list with dashed rules ────────── */}
      <section className="band-white py-20 lg:py-28">
        <div className="container-site">
          <SectionHeading
            eyebrow="— Our Menu —"
            title={<>Tonight&rsquo;s table, <span className="italic text-brown">by popular demand</span></>}
            lead="A taste of the restaurant menu. Add anything you like to a delivery order — the kitchen that plates it also packs it."
          />
          <div className="mx-auto mt-14 grid max-w-5xl gap-x-14 sm:grid-cols-2">
            {menuPreview.map((p) => (
              <MenuItemRow key={p.id} product={p} />
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link href="/menu" className="btn-outline">
              Explore the Full Menu
            </Link>
          </div>
        </div>
      </section>

      {/* ── 5 · SIGNATURE DISHES ────────────────────────────────────────── */}
      <section className="band-beige py-20 lg:py-28">
        <div className="container-site">
          <SectionHeading
            eyebrow="— Signature Dishes —"
            title="Plates that built our name"
            lead="The dishes regulars order before they even open the menu."
          />
          <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* ── 6 · ONLINE ORDERING — steps band ────────────────────────────── */}
      <section className="band-white py-20 lg:py-28">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="order-2 lg:order-1">
            <p className="eyebrow justify-start">— Order Online —</p>
            <h2 className="mt-5 text-[clamp(1.9rem,4vw,3rem)] font-medium leading-[1.15] text-charcoal">
              From our kitchen to your door, <span className="italic text-brown">in four steps.</span>
            </h2>
            <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-muted">
              Our online market runs on the same kitchen as the restaurant. Build an order below,
              check out securely, and follow it live from confirmation to delivery.
            </p>
            <ol className="mt-8 space-y-0">
              {[
                ["01", "Fill your basket", "Browse dishes, groceries and packs — prices update as you go."],
                ["02", "Check out securely", "Pay through Paystack or Flutterwave, or pay on delivery."],
                ["03", "We prepare & pack", "Chilled and sealed properly — cold-chain items travel cold."],
                ["04", "Track to your door", "Every order gets a live status timeline you can check any time."],
              ].map(([n, t, c]) => (
                <li key={n} className="flex gap-5 border-b border-dashed border-ink/15 py-5 first:pt-0 last:border-0">
                  <span className="font-serif text-[22px] italic text-brown">{n}</span>
                  <div>
                    <h3 className="font-serif text-[19px] text-charcoal">{t}</h3>
                    <p className="mt-1 text-[13.5px] leading-relaxed text-muted">{c}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link href="/shop" className="btn-fill">
                Start an Order
              </Link>
              <Link href="/track-order" className="btn-brown-ghost">
                Track an Order
              </Link>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <div className="relative">
              <div className="img-frame relative aspect-[4/3] lg:aspect-[5/6]">
                <Image
                  src="/images/grocery_bag_1.jpg"
                  alt="A Deluxe Foods delivery bag packed with fresh groceries"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-7 left-8 bg-charcoal px-8 py-6 text-cream shadow-2xl">
                <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-brown">Free delivery</p>
                <p className="mt-1.5 font-serif text-[22px]">on orders over {formatNaira(80000)}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 7 · DELIVERY & LOGISTICS — dark image band ──────────────────── */}
      <section className="relative overflow-hidden py-24 lg:py-32">
        <Image src="/images/van_3.jpg" alt="" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-charcoal/82" aria-hidden="true" />
        <div className="container-site relative z-10 grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow justify-start">— Delivery & Logistics —</p>
            <h2 className="mt-5 max-w-xl text-[clamp(1.9rem,4vw,3rem)] font-medium leading-[1.15] text-cream">
              Built for more than <span className="italic text-brown">one plate at a time.</span>
            </h2>
            <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-cream/70">
              Behind the restaurant is a proper supply operation: chilled vans, cold-chain packs
              and a distribution desk that moves food for restaurants, hotels and retail buyers.
              Every delivery is tracked; every quote is confirmed with you before anything ships.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link href="/delivery-logistics" className="btn-fill">
                Explore Logistics
              </Link>
              <Link href="/track-order" className="btn-ghost">
                Track a Delivery
              </Link>
            </div>
          </div>
          <div className="grid gap-px overflow-hidden border border-cream/15 bg-cream/10 sm:grid-cols-2">
            {[
              ["Cold-Chain", "Chilled transport for proteins and frozen goods."],
              ["Tracked Orders", "A live status timeline on every single order."],
              ["Bulk Capable", "From one tray to pallet quantities for businesses."],
              ["Restaurant Supply", "Ingredients and prepared packs for hospitality."],
            ].map(([t, c]) => (
              <div key={t} className="bg-charcoal/80 p-7 backdrop-blur-sm">
                <h3 className="font-serif text-[20px] text-cream">{t}</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-cream/60">{c}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 8 · CORPORATE — split with checklist ────────────────────────── */}
      <section className="band-white py-20 lg:py-28">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="eyebrow justify-start">— Corporate & Catering —</p>
            <h2 className="mt-5 text-[clamp(1.9rem,4vw,3rem)] font-medium leading-[1.15] text-charcoal">
              Feeding teams, events and <span className="italic text-brown">whole businesses.</span>
            </h2>
            <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-muted">
              From the weekly office lunch to a 300-guest wedding, our corporate desk plans menus,
              quantities and delivery windows with you — with one invoice and a named contact.
            </p>
            <ul className="mt-8 space-y-4">
              {[
                "Office meal programs and weekly supply plans",
                "Event catering for weddings, conferences and launches",
                "Wholesale ingredients for restaurants, hotels and retailers",
                "Bulk packs for retailers and re-sellers",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-[15px] text-ink/80">
                  <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center bg-brown text-white" aria-hidden="true">
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-9">
              <Link href="/corporate-orders" className="btn-fill">
                Request a Corporate Quote
              </Link>
            </div>
          </div>
          <div className="img-frame relative aspect-[4/3]">
            <Image
              src="/images/catering_1.jpg"
              alt="A Deluxe Foods corporate buffet with chafing dishes"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute -left-6 -top-6 -z-10 hidden h-full w-full border border-brown/40 lg:block" aria-hidden="true" />
          </div>
        </div>
      </section>

      {/* ── 9 · TESTIMONIALS ────────────────────────────────────────────── */}
      <TestimonialSlider image="/images/interior_2.jpg" />

      {/* ── 10 · PROMO BAND ─────────────────────────────────────────────── */}
      {heroPromo && (
        <section className="relative overflow-hidden">
          <Image src={heroPromo.image} alt="" fill sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-charcoal/78" aria-hidden="true" />
          <div className="container-site relative z-10 flex flex-col items-center py-24 text-center lg:py-28">
            <p className="eyebrow justify-center">{heroPromo.tag}</p>
            <h2 className="mt-5 max-w-2xl text-[clamp(2rem,4.4vw,3.2rem)] font-medium leading-[1.14] text-cream">
              {heroPromo.title} — <span className="italic text-brown">{heroPromo.subtitle}</span>
            </h2>
            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-cream/70">{heroPromo.description}</p>
            <Link href={heroPromo.cta_href} className="btn-fill mt-9">
              {heroPromo.cta_label}
            </Link>
          </div>
        </section>
      )}

      {/* ── 11 · SHOP PICKS — bestsellers strip ─────────────────────────── */}
      <section className="band-cream py-20 lg:py-28">
        <div className="container-site">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="— From the Market —"
              title="Customer favourites, sealed & delivered"
              align="left"
              className="max-w-xl"
            />
            <Link href="/shop" className="btn-outline">
              Shop All Products
            </Link>
          </div>
          <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {shopPicks.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* ── 12 · RESERVATION CTA ────────────────────────────────────────── */}
      <section className="band-white py-20 text-center lg:py-24">
        <div className="container-site">
          <p className="eyebrow justify-center">— Book a Table —</p>
          <h2 className="mx-auto mt-5 max-w-2xl text-[clamp(1.9rem,4vw,2.9rem)] font-medium leading-[1.18] text-charcoal">
            Prefer to dine in? <span className="italic text-brown">Call us to reserve your evening.</span>
          </h2>
          <a href={SITE.phoneHref} className="btn-fill mt-9 !px-10">
            {SITE.phone}
          </a>
        </div>
      </section>
    </>
  );
}
