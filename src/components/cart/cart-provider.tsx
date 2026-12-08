"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import type { CartItem, Product } from "@/types";
import { DELIVERY, formatNaira } from "@/lib/format";

const STORAGE_KEY = "df_cart_v1";

interface CartContextValue {
  items: CartItem[];
  hydrated: boolean;
  count: number;
  subtotal: number;
  deliveryFee: number;
  total: number;
  add: (product: Product, qty?: number) => void;
  setQty: (productId: number, qty: number) => void;
  remove: (productId: number) => void;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as CartItem[];
        if (Array.isArray(parsed)) setItems(parsed.filter((i) => i && i.productId && i.qty > 0));
      }
    } catch {
      /* corrupted cart — start fresh */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* storage full — ignore */
    }
  }, [items, hydrated]);

  const showToast = useCallback((name: string) => {
    setToast(name);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2600);
  }, []);

  const add = useCallback(
    (product: Product, qty = 1) => {
      setItems((prev) => {
        const existing = prev.find((i) => i.productId === product.id);
        const cap = Math.max(1, product.stock || 99);
        if (existing) {
          return prev.map((i) =>
            i.productId === product.id ? { ...i, qty: Math.min(cap, i.qty + qty) } : i
          );
        }
        return [
          ...prev,
          {
            productId: product.id,
            slug: product.slug,
            name: product.name,
            price: product.price,
            image: product.image,
            unit: product.unit,
            qty: Math.min(cap, qty),
            stock: cap,
          },
        ];
      });
      showToast(product.name);
    },
    [showToast]
  );

  const setQty = useCallback((productId: number, qty: number) => {
    setItems((prev) =>
      prev
        .map((i) =>
          i.productId === productId ? { ...i, qty: Math.max(0, Math.min(i.stock || 99, qty)) } : i
        )
        .filter((i) => i.qty > 0)
    );
  }, []);

  const remove = useCallback((productId: number) => {
    setItems((prev) => prev.filter((i) => i.productId !== productId));
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const value = useMemo<CartContextValue>(() => {
    const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
    const count = items.reduce((s, i) => s + i.qty, 0);
    return {
      items,
      hydrated,
      count,
      subtotal,
      deliveryFee: subtotal > 0 && subtotal < DELIVERY.freeThreshold ? DELIVERY.fee : 0,
      total: subtotal + (subtotal > 0 && subtotal < DELIVERY.freeThreshold ? DELIVERY.fee : 0),
      add,
      setQty,
      remove,
      clear,
    };
  }, [items, hydrated, add, setQty, remove, clear]);

  return (
    <CartContext.Provider value={value}>
      {children}
      {toast && (
        <div
          role="status"
          className="fixed bottom-6 left-1/2 z-[90] flex w-[calc(100%-2.5rem)] max-w-sm -translate-x-1/2 items-center gap-3 border border-white/10 bg-charcoal px-5 py-4 text-cream shadow-2xl"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center bg-brown text-white">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
              <path d="M20 6 9 17l-5-5" />
            </svg>
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-brown">Added to cart</p>
            <p className="truncate text-sm text-cream/90">{toast}</p>
          </div>
          <Link href="/cart" className="shrink-0 text-[11px] font-semibold uppercase tracking-[0.2em] text-brown hover:text-cream">
            View
          </Link>
        </div>
      )}
    </CartContext.Provider>
  );
}

export { formatNaira };
