"use client";

import AddToCartButton from "./add-to-cart-button";
import { formatNaira } from "@/lib/format";
import type { Product } from "@/types";

/**
 * Caverta-style menu row: name left, price right-aligned on the same line,
 * thin dashed rule underneath. Includes an add-to-cart control.
 */
export default function MenuItemRow({ product }: { product: Product }) {
  return (
    <div className="dashed-rule flex items-baseline gap-3 py-4 first:pt-0">
      <div className="min-w-0 flex-1">
        <p className="font-serif text-[18.5px] leading-snug text-charcoal">{product.name}</p>
        <p className="mt-1 max-w-md text-[13px] leading-relaxed text-muted">{product.description}</p>
      </div>
      <p className="shrink-0 font-serif text-[17px] text-brown">{formatNaira(product.price)}</p>
      <div className="shrink-0 self-center">
        <AddToCartButton product={product} variant="icon" label="" />
      </div>
    </div>
  );
}
