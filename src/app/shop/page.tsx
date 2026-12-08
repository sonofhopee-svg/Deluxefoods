import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import PageHero from "@/components/layout/page-hero";
import SectionHeading from "@/components/ui/section-heading";
import ShopBrowser from "@/components/shop/shop-browser";
import { getCategories, getProducts, getPromotions } from "@/lib/queries";
import { formatNaira } from "@/lib/format";

export const metadata: Metadata = {
  title: "Online Shop",
  description:
    "Shop premium Nigerian food supplies online — rice, grains, spices, oils, sauces, frozen proteins, party packs and drinks. Tracked delivery, secure checkout.",
  alternates: { canonical: "/shop" },
  openGraph: { title: "Online Shop — Deluxe Foods", images: ["/images/grocery_bag_1.jpg"] },
};

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; q?: string }>;
}) {
  const { category, q } = await searchParams;
  const categories = getCategories("shop");
  const products = getProducts({ kind: "shop" });
  const featured = products.filter((p) => p.is_featured).slice(0, 4);
  const bestsellers = products.filter((p) => p.is_bestseller).slice(0, 4);
  const promo = getPromotions().find((p) => p.slug === "free-delivery-weekends");

  return (
    <>
      <PageHero
        eyebrow="— Online Shop —"
        title="The Deluxe market, open twenty-four hours."
        lead="Everything our kitchen uses, sealed for your shelf — plus ready-to-serve packs for the weekend. Search, filter and check out securely."
        image="/images/grocery_bag_1.jpg"
      />

      {/* featured */}
      <section className="band-white py-16 lg:py-20">
        <div className="container-site">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="— Featured —"
              title="Picked by our kitchen"
              align="left"
              className="max-w-lg"
            />
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((p) => (
              <ShopMiniCard key={p.id} product={p} tag="Featured" />
            ))}
          </div>
        </div>
      </section>

      {/* promo strip */}
      {promo && (
        <section className="relative overflow-hidden">
          <div className="absolute inset-0">
            <Image src={promo.image} alt="" fill sizes="100vw" className="object-cover" />
            <div className="absolute inset-0 bg-charcoal/80" aria-hidden="true" />
          </div>
          <div className="container-site relative z-10 flex flex-wrap items-center justify-between gap-6 py-12">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-brown">{promo.tag}</p>
              <h2 className="mt-2 font-serif text-[clamp(1.5rem,3vw,2.2rem)] text-cream">
                {promo.title} — <span className="italic text-brown">{promo.subtitle}</span>
              </h2>
            </div>
            <span className="border border-brown px-6 py-3 font-serif text-[18px] text-brown">{promo.discount_label}</span>
          </div>
        </section>
      )}

      {/* bestsellers */}
      <section className="band-cream py-16 lg:py-20">
        <div className="container-site">
          <SectionHeading
            eyebrow="— Bestsellers —"
            title="What everyone is stocking"
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {bestsellers.map((p) => (
              <ShopMiniCard key={p.id} product={p} tag="Bestseller" />
            ))}
          </div>
        </div>
      </section>

      {/* catalogue browser */}
      <section className="band-white py-16 lg:py-20" id="catalogue">
        <div className="container-site pb-10">
          <SectionHeading
            eyebrow="— Full Catalogue —"
            title="Browse the whole market"
            lead="Filter by category, search by name, and sort by whatever matters to you today."
          />
        </div>
        <ShopBrowser products={products} categories={categories} initialCategory={category ?? ""} initialQuery={q ?? ""} />
      </section>
    </>
  );
}

function ShopMiniCard({ product, tag }: { product: import("@/types").Product; tag: string }) {
  return (
    <article className="group relative flex items-center gap-4 border border-ink/10 bg-white p-4 transition-shadow hover:shadow-lg">
      <Link href={`/product/${product.slug}`} className="img-frame relative h-24 w-24 shrink-0">
        <Image src={product.image} alt={product.name} fill sizes="96px" className="object-cover" />
      </Link>
      <div className="min-w-0 flex-1">
        <p className="text-[9.5px] font-semibold uppercase tracking-[0.24em] text-brown">{tag}</p>
        <h3 className="mt-1 truncate font-serif text-[17px] leading-snug text-charcoal">
          <Link href={`/product/${product.slug}`} className="transition-colors hover:text-brown">
            {product.name}
          </Link>
        </h3>
        <p className="mt-1 text-[14px] text-ink/70">
          {formatNaira(product.price)} <span className="text-[11px] text-ink/40">/ {product.unit}</span>
        </p>
      </div>
    </article>
  );
}
