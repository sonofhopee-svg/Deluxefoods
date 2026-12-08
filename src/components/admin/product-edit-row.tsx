"use client";

import { useState } from "react";
import { updateProductAction } from "@/lib/admin-actions";
import { formatNaira } from "@/lib/format";
import type { Product } from "@/types";

export default function ProductEditRow({ product }: { product: Product }) {
  const [editing, setEditing] = useState(false);
  const [price, setPrice] = useState(String(product.price));
  const [stock, setStock] = useState(String(product.stock));
  const [active, setActive] = useState(product.is_active);
  const [featured, setFeatured] = useState(product.is_featured);
  const [bestseller, setBestseller] = useState(product.is_bestseller);

  return (
    <div className="border border-cream/12 bg-charcoal p-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="min-w-0 flex-1">
          <p className="font-serif text-[17px] text-cream">
            {product.name}
            <span className="ml-3 align-middle font-sans text-[10.5px] uppercase tracking-[0.16em] text-cream/40">
              {product.category_name}
            </span>
          </p>
          <p className="mt-1 text-[12.5px] text-cream/55">
            {formatNaira(product.price)} / {product.unit} · stock {product.stock} ·{" "}
            <span className={product.is_active ? "text-emerald-400" : "text-red-400"}>
              {product.is_active ? "active" : "hidden"}
            </span>
            {product.is_featured ? " · featured" : ""}
            {product.is_bestseller ? " · bestseller" : ""}
          </p>
        </div>
        <button
          onClick={() => setEditing((v) => !v)}
          className="border border-cream/25 px-4 py-2 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-cream/70 transition-colors hover:border-brown hover:text-brown"
          aria-expanded={editing}
        >
          {editing ? "Close" : "Edit"}
        </button>
      </div>

      {editing && (
        <form action={updateProductAction} className="mt-4 border-t border-cream/10 pt-4">
          <input type="hidden" name="id" value={product.id} />
          <div className="flex flex-wrap items-end gap-4">
            <div>
              <label htmlFor={`price-${product.id}`} className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-cream/45">
                Price (₦)
              </label>
              <input
                id={`price-${product.id}`}
                name="price"
                type="number"
                min="0"
                step="0.01"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="mt-1.5 w-32 border border-cream/20 bg-coal px-3 py-2 text-[13px] text-cream focus:border-brown focus:outline-none"
                required
              />
            </div>
            <div>
              <label htmlFor={`stock-${product.id}`} className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-cream/45">
                Stock
              </label>
              <input
                id={`stock-${product.id}`}
                name="stock"
                type="number"
                min="0"
                value={stock}
                onChange={(e) => setStock(e.target.value)}
                className="mt-1.5 w-24 border border-cream/20 bg-coal px-3 py-2 text-[13px] text-cream focus:border-brown focus:outline-none"
                required
              />
            </div>
            {(
              [
                ["isActive", active, setActive, "Active"],
                ["isFeatured", featured, setFeatured, "Featured"],
                ["isBestseller", bestseller, setBestseller, "Bestseller"],
              ] as const
            ).map(([name, value, setter, label]) => (
              <label key={name} className="flex items-center gap-2 text-[12.5px] text-cream/70">
                <input
                  type="checkbox"
                  name={name}
                  checked={value}
                  onChange={(e) => setter(e.target.checked)}
                  className="h-4 w-4 accent-[#A98770]"
                />
                {label}
              </label>
            ))}
            <button type="submit" className="btn-fill !px-6 !py-2.5 !text-[10px]">
              Save Changes
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
