"use client";

import { useState } from "react";
import { useCart } from "@/components/cart/cart-provider";
import type { Product } from "@/types";

export default function AddToCartButton({
  product,
  variant = "solid",
  label = "Add to Cart",
  className = "",
}: {
  product: Product;
  variant?: "solid" | "ghost" | "icon";
  label?: string;
  className?: string;
}) {
  const { add } = useCart();
  const [adding, setAdding] = useState(false);

  if (product.stock <= 0) {
    return (
      <span className={`inline-flex cursor-not-allowed items-center border border-ink/15 px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-ink/35 ${className}`}>
        Sold Out
      </span>
    );
  }

  const base =
    variant === "icon"
      ? "inline-flex h-10 w-10 items-center justify-center bg-charcoal text-cream transition-colors hover:bg-brown"
      : variant === "ghost"
        ? "btn-brown-ghost !px-5 !py-2.5 !text-[10px]"
        : "btn-fill !px-5 !py-2.5 !text-[10px]";

  return (
    <button
      type="button"
      className={`${base} ${className}`}
      aria-label={`Add ${product.name} to cart`}
      onClick={() => {
        setAdding(true);
        add(product, 1);
        setTimeout(() => setAdding(false), 900);
      }}
    >
      {variant === "icon" ? (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <circle cx="9" cy="21" r="1.4" />
          <circle cx="19" cy="21" r="1.4" />
          <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57L23 6H5.12" />
          <path d="M12 8v6M9 11h6" />
        </svg>
      ) : adding ? (
        "Added ✓"
      ) : (
        label
      )}
    </button>
  );
}
