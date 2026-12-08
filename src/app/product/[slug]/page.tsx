import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ProductPurchase from "@/components/product/product-purchase";
import ProductCard from "@/components/product/product-card";
import { getProductBySlug, getRelatedProducts } from "@/lib/queries";
import { formatNaira, SITE } from "@/lib/format";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Product Not Found" };
  return {
    title: product.name,
    description: product.description.slice(0, 155),
    alternates: { canonical: `/product/${product.slug}` },
    openGraph: {
      title: `${product.name} — Deluxe Foods`,
      description: product.description.slice(0, 155),
      images: [{ url: product.image, alt: product.name }],
    },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();
  const related = getRelatedProducts(product, 4);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: `${SITE.url}${product.image}`,
    description: product.description,
    category: product.category_name,
    brand: { "@type": "Brand", name: "Deluxe Foods" },
    offers: {
      "@type": "Offer",
      priceCurrency: "NGN",
      price: product.price,
      availability: product.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      url: `${SITE.url}/product/${product.slug}`,
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="bg-charcoal pb-14 pt-36 lg:pt-44">
        <div className="container-site">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-cream/45">
            <Link href="/" className="hover:text-brown">Home</Link>
            <span className="text-brown">—</span>
            <Link href="/shop" className="hover:text-brown">Shop</Link>
            {product.category_name && product.category_slug && (
              <>
                <span className="text-brown">—</span>
                <Link href={`/shop?category=${product.category_slug}`} className="hover:text-brown">
                  {product.category_name}
                </Link>
              </>
            )}
          </nav>
        </div>
      </section>

      <section className="band-white pb-20 lg:pb-28">
        <div className="container-site">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
            {/* image */}
            <div className="img-frame relative aspect-square lg:-mt-16 lg:shadow-[0_30px_80px_-30px_rgba(0,0,0,0.5)]">
              <Image
                src={product.image}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              {product.badge && (
                <span className="absolute left-5 top-5 bg-brown px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-white">
                  {product.badge}
                </span>
              )}
            </div>

            {/* details */}
            <div className="lg:py-8">
              <p className="eyebrow justify-start">{product.category_name}</p>
              <h1 className="mt-4 text-[clamp(2rem,4vw,3rem)] font-medium leading-[1.14] text-charcoal">
                {product.name}
              </h1>
              <p className="mt-5 font-serif text-[28px] text-brown">
                {formatNaira(product.price)}
                <span className="ml-2 font-sans text-[12px] uppercase tracking-[0.18em] text-ink/40">
                  / {product.unit}
                </span>
              </p>
              <p className="mt-6 max-w-lg text-[15.5px] leading-relaxed text-muted">
                {product.description}
              </p>

              <div className="mt-6 flex items-center gap-3 text-[12.5px]">
                <span
                  className={`inline-block h-2.5 w-2.5 rounded-full ${product.stock > 0 ? "bg-emerald-600" : "bg-red-500"}`}
                  aria-hidden="true"
                />
                <span className={product.stock > 0 ? "text-ink/70" : "text-red-600"}>
                  {product.stock > 0 ? `In stock — ${product.stock} units` : "Sold out"}
                </span>
              </div>

              <div className="mt-8 border-t border-dashed border-ink/15 pt-8">
                <ProductPurchase product={product} />
              </div>

              <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-4 border-t border-ink/10 pt-8 text-[13.5px]">
                <div>
                  <dt className="text-[10.5px] font-semibold uppercase tracking-[0.22em] text-ink/45">Pack size</dt>
                  <dd className="mt-1 text-ink/80">{product.unit}</dd>
                </div>
                <div>
                  <dt className="text-[10.5px] font-semibold uppercase tracking-[0.22em] text-ink/45">Category</dt>
                  <dd className="mt-1 text-ink/80">{product.category_name}</dd>
                </div>
                <div>
                  <dt className="text-[10.5px] font-semibold uppercase tracking-[0.22em] text-ink/45">Delivery</dt>
                  <dd className="mt-1 text-ink/80">Tracked, {formatNaira(3500)} flat — free over {formatNaira(80000)}</dd>
                </div>
                <div>
                  <dt className="text-[10.5px] font-semibold uppercase tracking-[0.22em] text-ink/45">Payments</dt>
                  <dd className="mt-1 text-ink/80">Paystack · Flutterwave · On delivery</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* related */}
      <section className="band-cream py-16 lg:py-24">
        <div className="container-site">
          <div className="text-center">
            <p className="eyebrow justify-center">— You May Also Need —</p>
            <h2 className="mt-4 font-serif text-[clamp(1.7rem,3.4vw,2.4rem)] text-charcoal">
              Pairs well with this
            </h2>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
