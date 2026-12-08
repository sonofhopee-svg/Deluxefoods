import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import PageHero from "@/components/layout/page-hero";
import MenuItemRow from "@/components/product/menu-item-row";
import { getCategories, getProducts } from "@/lib/queries";
import { cn } from "@/lib/cn";
import type { Product } from "@/types";

export const metadata: Metadata = {
  title: "Our Menu",
  description:
    "The Deluxe Foods restaurant menu — starters, soups, main dishes, rice, pasta, grills, seafood, desserts and beverages. Dine in, or add any dish to a delivery order.",
  alternates: { canonical: "/menu" },
  openGraph: { title: "Our Menu — Deluxe Foods", images: ["/images/jollof_1.jpg"] },
};

type Variant = "list2" | "band1" | "compact3";

const VARIANT_BY_SLUG: Record<string, Variant> = {
  starters: "list2",
  soups: "list2",
  "main-dishes": "list2",
  "rice-dishes": "list2",
  pasta: "list2",
  grills: "band1",
  seafood: "list2",
  desserts: "compact3",
  beverages: "compact3",
};

const BAND_IMAGES: Record<string, string> = {
  grills: "/images/steak_2.jpg",
};

const FEATURE_ROWS: Record<string, string[]> = {
  "main-dishes": ["/images/jollof_1.jpg", "/images/steak_1.jpg", "/images/seafood_1.jpg"],
  seafood: ["/images/seafood_2.jpg"],
};

export default function MenuPage() {
  const cats = getCategories("menu");
  const products = getProducts({ kind: "menu" });
  const featured = products.filter((p) => p.is_featured).slice(0, 3);

  const grouped = new Map<number, Product[]>();
  for (const p of products) {
    const arr = grouped.get(p.category_id) ?? [];
    arr.push(p);
    grouped.set(p.category_id, arr);
  }

  let bandIndex = 0;

  return (
    <>
      <PageHero
        eyebrow="— Our Menu —"
        title="Cooked with fire, served with patience."
        lead="The full restaurant menu. Every dish can also be added to a delivery order from the cart icon beside it."
        image="/images/jollof_1.jpg"
      />

      {/* chef's selection */}
      <section className="band-white py-20 lg:py-24">
        <div className="container-site">
          <div className="text-center">
            <p className="eyebrow justify-center">— Chef's Selection —</p>
            <h2 className="mt-4 text-[clamp(1.9rem,4vw,2.9rem)] font-medium text-charcoal">
              Where most tables <span className="italic text-brown">begin</span>
            </h2>
          </div>
          <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((p) => (
              <article key={p.id} className="group">
                <Link href={`/product/${p.slug}`} className="img-frame relative block aspect-[4/3]">
                  <Image
                    src={p.image}
                    alt={p.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                  />
                  <span className="absolute bottom-4 left-4 bg-charcoal px-4 py-2 font-serif text-[16px] text-cream">
                    {p.name}
                  </span>
                </Link>
                <p className="mt-3 line-clamp-2 text-[13.5px] leading-relaxed text-muted">{p.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* category jump links */}
      <nav aria-label="Menu categories" className="border-y border-ink/10 bg-cream py-4">
        <div className="container-site flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {cats.map((c, i) => (
            <Link
              key={c.slug}
              href={`#${c.slug}`}
              className="text-[11px] font-semibold uppercase tracking-[0.24em] text-ink/60 transition-colors hover:text-brown"
            >
              <span className="mr-1.5 text-brown/70">{String(i + 1).padStart(2, "0")}</span>
              {c.name}
            </Link>
          ))}
        </div>
      </nav>

      {/* category sections */}
      {cats.map((cat) => {
        const items = grouped.get(cat.id) ?? [];
        const variant = VARIANT_BY_SLUG[cat.slug] ?? "list2";
        const isBand = variant === "band1";
        const bandBg = isBand ? "" : bandIndex % 2 === 0 ? "band-white" : "band-cream";
        if (!isBand) bandIndex++;
        const featureImgs = FEATURE_ROWS[cat.slug];

        return (
          <section key={cat.slug} id={cat.slug} className={cn(isBand ? "relative overflow-hidden" : bandBg, "scroll-mt-24 py-18 lg:py-24")}>
            {isBand && (
              <>
                <Image src={BAND_IMAGES[cat.slug]} alt="" fill sizes="100vw" className="object-cover" />
                <div className="absolute inset-0 bg-charcoal/85" aria-hidden="true" />
              </>
            )}
            <div className="container-site relative z-10">
              <div className={cn("grid gap-10", isBand && "lg:grid-cols-5 lg:items-center lg:gap-14")}>
                {isBand && (
                  <div className="lg:col-span-2">
                    <div className="img-frame relative aspect-[4/5]">
                      <Image
                        src={BAND_IMAGES[cat.slug]}
                        alt={cat.name}
                        fill
                        sizes="(max-width: 1024px) 100vw, 40vw"
                        className="object-cover"
                      />
                    </div>
                  </div>
                )}
                <div className={cn(isBand && "lg:col-span-3")}>
                  <p className={cn("eyebrow justify-start", isBand && "text-brown")}>— {cat.name} —</p>
                  <p className={cn("mt-4 max-w-xl text-[14.5px] leading-relaxed", isBand ? "text-cream/65" : "text-muted")}>
                    {cat.description}
                  </p>
                  {featureImgs && featureImgs.length > 1 && (
                    <div className="mb-8 grid grid-cols-3 gap-4">
                      {featureImgs.map((img, i) => (
                        <div key={img} className="img-frame relative aspect-[4/3]">
                          <Image src={img} alt={`${cat.name} plate ${i + 1}`} fill sizes="20vw" className="object-cover" />
                        </div>
                      ))}
                    </div>
                  )}
                  {featureImgs && featureImgs.length === 1 && (
                    <div className="img-frame relative mb-8 aspect-[16/9]">
                      <Image src={featureImgs[0]} alt={cat.name} fill sizes="100vw" className="object-cover" />
                    </div>
                  )}
                  {variant === "compact3" ? (
                    <div className="mt-8 grid gap-x-12 gap-y-1 sm:grid-cols-2 lg:grid-cols-3">
                      {items.map((p) => (
                        <MenuItemRow key={p.id} product={p} />
                      ))}
                    </div>
                  ) : (
                    <div className={cn("mt-6 grid gap-x-12", variant === "list2" ? "sm:grid-cols-2" : "")}>
                      {items.map((p) => (
                        <MenuItemRow key={p.id} product={p} />
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* CTA */}
      <section className="band-beige py-16 text-center">
        <div className="container-site">
          <p className="eyebrow justify-center">— Prefer Us at Your Table? —</p>
          <h2 className="mx-auto mt-4 max-w-2xl text-[clamp(1.8rem,3.8vw,2.6rem)] font-medium leading-[1.2] text-charcoal">
            Order the whole menu to your door — <span className="italic text-brown">or book your evening with us.</span>
          </h2>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/shop" className="btn-fill">
              Order Online
            </Link>
            <Link href="/contact" className="btn-brown-ghost">
              Book a Table
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
