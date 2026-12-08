"use client";

import { useState } from "react";
import { useCart } from "@/components/cart/cart-provider";
import type { Product } from "@/types";

export default function ProductPurchase({ product }: { product: Product }) {
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const max = Math.max(1, product.stock);

  if (product.stock <= 0) {
    return (
      <div className="border border-ink/15 bg-cream px-6 py-4 text-[13px] text-ink/60">
        Currently sold out — new stock lands weekly. Check the <strong>Special Offers</strong> page
        or contact us for a restock date.
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-wrap items-stretch gap-4">
        <div className="flex items-center border border-ink/20">
          <button
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            className="flex h-12 w-11 items-center justify-center text-[18px] text-ink/60 transition-colors hover:bg-cream hover:text-brown"
            aria-label="Decrease quantity"
          >
            −
          </button>
          <span className="w-10 text-center text-[15px] font-semibold" aria-live="polite">
            {qty}
          </span>
          <button
            onClick={() => setQty((q) => Math.min(max, q + 1))}
            className="flex h-12 w-11 items-center justify-center text-[18px] text-ink/60 transition-colors hover:bg-cream hover:text-brown"
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>
        <button
          onClick={() => {
            add(product, qty);
            setAdded(true);
            setTimeout(() => setAdded(false), 1400);
          }}
          className="btn-fill flex-1 sm:flex-none sm:px-10"
        >
          {added ? "Added to Cart ✓" : "Add to Cart"}
        </button>
      </div>
      <p className="mt-3 text-[12px] text-ink/45">{max} units available right now.</p>
    </div>
  );
}
