"use client";

import { useMemo, useState } from "react";
import ProductCard from "@/components/product/product-card";
import { formatNaira } from "@/lib/format";
import { cn } from "@/lib/cn";
import type { Category, Product } from "@/types";

type Sort = "featured" | "price-asc" | "price-desc" | "name-asc" | "name-desc";

export default function ShopBrowser({
  products,
  categories,
  initialCategory = "",
  initialQuery = "",
}: {
  products: Product[];
  categories: Category[];
  initialCategory?: string;
  initialQuery?: string;
}) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(initialCategory);
  const [sort, setSort] = useState<Sort>("featured");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filtered = useMemo(() => {
    let list = [...products];
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          (p.category_name ?? "").toLowerCase().includes(q)
      );
    }
    if (category) list = list.filter((p) => p.category_slug === category);
    if (inStockOnly) list = list.filter((p) => p.stock > 0);

    switch (sort) {
      case "price-asc": list.sort((a, b) => a.price - b.price); break;
      case "price-desc": list.sort((a, b) => b.price - a.price); break;
      case "name-asc": list.sort((a, b) => a.name.localeCompare(b.name)); break;
      case "name-desc": list.sort((a, b) => b.name.localeCompare(a.name)); break;
      default:
        list.sort(
          (a, b) =>
            Number(b.is_featured) - Number(a.is_featured) ||
            Number(b.is_bestseller) - Number(a.is_bestseller) ||
            a.name.localeCompare(b.name)
        );
    }
    return list;
  }, [products, query, category, sort, inStockOnly]);

  const counts = useMemo(() => {
    const m = new Map<string, number>();
    for (const p of products) {
      const slug = p.category_slug ?? "";
      m.set(slug, (m.get(slug) ?? 0) + 1);
    }
    return m;
  }, [products]);

  return (
    <div className="container-site grid gap-10 pb-24 lg:grid-cols-[260px_1fr] lg:gap-12">
      {/* ── Filters ── */}
      <aside className={cn("lg:block", filtersOpen ? "block" : "hidden")} aria-label="Product filters">
        <div className="border border-ink/10 bg-white p-6 lg:sticky lg:top-28">
          <div>
            <label htmlFor="shop-search" className="label-field">
              Search
            </label>
            <div className="relative">
              <input
                id="shop-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Rice, spice, pack…"
                className="input-field pr-9"
              />
              <svg
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-ink/30"
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
            </div>
          </div>

          <div className="mt-7">
            <p className="label-field">Categories</p>
            <ul className="space-y-1">
              <li>
                <button
                  onClick={() => setCategory("")}
                  className={cn(
                    "flex w-full items-center justify-between px-3 py-2 text-[13.5px] transition-colors",
                    category === "" ? "bg-charcoal text-cream" : "text-ink/70 hover:bg-cream"
                  )}
                >
                  All Products
                  <span className="text-[11px] opacity-60">{products.length}</span>
                </button>
              </li>
              {categories.map((c) => (
                <li key={c.slug}>
                  <button
                    onClick={() => setCategory(category === c.slug ? "" : c.slug)}
                    className={cn(
                      "flex w-full items-center justify-between px-3 py-2 text-[13.5px] transition-colors",
                      category === c.slug ? "bg-charcoal text-cream" : "text-ink/70 hover:bg-cream"
                    )}
                  >
                    {c.name}
                    <span className="text-[11px] opacity-60">{counts.get(c.slug) ?? 0}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-7">
            <p className="label-field">Sort by</p>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="input-field"
              aria-label="Sort products"
            >
              <option value="featured">Featured & Bestsellers</option>
              <option value="price-asc">Price — Low to High</option>
              <option value="price-desc">Price — High to Low</option>
              <option value="name-asc">Name — A to Z</option>
              <option value="name-desc">Name — Z to A</option>
            </select>
          </div>

          <label className="mt-7 flex cursor-pointer items-center gap-3 text-[13.5px] text-ink/70">
            <input
              type="checkbox"
              checked={inStockOnly}
              onChange={(e) => setInStockOnly(e.target.checked)}
              className="h-4 w-4 accent-[#A98770]"
            />
            In stock only
          </label>

          {category && (
            <button onClick={() => setCategory("")} className="mt-6 w-full border border-ink/20 px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-ink/60 transition-colors hover:border-brown hover:text-brown">
              Clear Category
            </button>
          )}
        </div>
      </aside>

      {/* ── Grid ── */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ink/10 pb-5">
          <p className="text-[13px] uppercase tracking-[0.2em] text-ink/50">
            {filtered.length} {filtered.length === 1 ? "product" : "products"}
            {category && <> · <span className="text-brown">{categories.find((c) => c.slug === category)?.name}</span></>}
          </p>
          <button
            onClick={() => setFiltersOpen((v) => !v)}
            className="border border-ink/20 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-ink/70 lg:hidden"
            aria-expanded={filtersOpen}
          >
            {filtersOpen ? "Hide Filters" : "Show Filters"}
          </button>
        </div>

        {filtered.length === 0 ? (
          <div className="py-24 text-center">
            <p className="font-serif text-[24px] text-charcoal">Nothing matches that search.</p>
            <p className="mt-2 text-[14px] text-muted">
              Try a different word, or clear the filters below.
            </p>
            <button
              onClick={() => {
                setQuery("");
                setCategory("");
                setInStockOnly(false);
              }}
              className="btn-brown-ghost mt-6"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}

        <p className="mt-12 border-t border-dashed border-ink/15 pt-6 text-[12.5px] leading-relaxed text-ink/45">
          Prices shown include VAT where applicable · Delivery fee {formatNaira(3500)}, free above{" "}
          {formatNaira(80000)} · Stock levels update live as orders are placed.
        </p>
      </div>
    </div>
  );
}
