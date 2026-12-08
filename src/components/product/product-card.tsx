import Image from "next/image";
import Link from "next/link";
import AddToCartButton from "./add-to-cart-button";
import { formatNaira } from "@/lib/format";
import type { Product } from "@/types";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group relative flex flex-col border border-ink/8 bg-white transition-shadow duration-300 hover:shadow-[0_24px_60px_-24px_rgba(32,32,29,0.35)]">
      <Link
        href={`/product/${product.slug}`}
        className="relative block aspect-[4/3] overflow-hidden"
        aria-label={`View ${product.name}`}
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 320px"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.06]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        {(product.badge || product.is_bestseller) && (
          <span className="absolute left-4 top-4 bg-charcoal px-3 py-1.5 text-[9.5px] font-semibold uppercase tracking-[0.24em] text-cream">
            {product.badge || "Bestseller"}
          </span>
        )}
        {product.is_featured && !product.badge && (
          <span className="absolute left-4 top-4 bg-brown px-3 py-1.5 text-[9.5px] font-semibold uppercase tracking-[0.24em] text-white">
            Featured
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-5">
        {product.category_name && (
          <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-brown">
            {product.category_name}
          </p>
        )}
        <h3 className="mt-2 font-serif text-[20px] leading-snug text-charcoal">
          <Link href={`/product/${product.slug}`} className="transition-colors hover:text-brown">
            {product.name}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-2 flex-1 text-[13.5px] leading-relaxed text-muted">
          {product.description}
        </p>
        <div className="mt-4 flex items-center justify-between border-t border-dashed border-ink/15 pt-4">
          <div>
            <p className="font-serif text-[19px] text-charcoal">{formatNaira(product.price)}</p>
            <p className="text-[11px] uppercase tracking-[0.16em] text-ink/40">{product.unit}</p>
          </div>
          <AddToCartButton product={product} />
        </div>
      </div>
    </article>
  );
}
