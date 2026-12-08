"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/components/cart/cart-provider";
import { SITE } from "@/lib/format";
import { logoutAction } from "@/lib/actions";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/menu", label: "Our Menu" },
  { href: "/shop", label: "Online Shop" },
  { href: "/corporate-orders", label: "Corporate" },
  { href: "/delivery-logistics", label: "Delivery" },
  { href: "/offers", label: "Offers" },
  { href: "/contact", label: "Contact" },
];

type Me = { id: number; name: string; role: string } | null;

function Wordmark({ light = true }: { light?: boolean }) {
  return (
    <Link href="/" className="group flex flex-col leading-none" aria-label="Deluxe Foods — home">
      <span
        className={`font-serif text-[26px] tracking-[0.06em] ${light ? "text-cream" : "text-charcoal"}`}
      >
        Deluxe <span className="italic text-brown">Foods</span>
      </span>
      <span
        className={`mt-1 text-[8.5px] font-semibold uppercase tracking-[0.52em] ${
          light ? "text-cream/60" : "text-ink/50"
        }`}
      >
        Restaurant & Supply Co.
      </span>
    </Link>
  );
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [me, setMe] = useState<Me>(null);
  const { count, hydrated } = useCart();
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    let alive = true;
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((d) => {
        if (alive) setMe(d.user ?? null);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled || open ? "bg-charcoal/95 shadow-[0_10px_40px_rgba(0,0,0,0.35)] backdrop-blur-md" : "bg-gradient-to-b from-black/55 to-transparent"
        }`}
      >
        <div className="container-site flex h-[76px] items-center justify-between gap-6 lg:h-[86px]">
          <Wordmark />

          {/* desktop nav */}
          <nav className="hidden xl:flex items-center gap-7" aria-label="Primary">
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className={`relative whitespace-nowrap text-[11.5px] font-semibold uppercase tracking-[0.22em] transition-colors hover:text-brown ${
                  isActive(n.href) ? "text-brown" : "text-cream/85"
                }`}
              >
                {n.label}
                <span
                  className={`absolute -bottom-1.5 left-0 h-px bg-brown transition-all duration-300 ${
                    isActive(n.href) ? "w-full" : "w-0"
                  }`}
                />
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3 lg:gap-4">
            <a
              href={SITE.phoneHref}
              className="hidden items-center gap-2 text-[12.5px] font-medium tracking-[0.08em] text-cream/80 transition-colors hover:text-brown xl:flex"
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              {SITE.phone}
            </a>

            <Link
              href={me ? (me.role === "admin" ? "/admin" : "/account") : "/login"}
              className="hidden h-10 w-10 items-center justify-center text-cream/85 transition-colors hover:text-brown sm:flex"
              aria-label={me ? `Account — ${me.name}` : "Sign in"}
            >
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </Link>

            <Link
              href="/cart"
              className="relative flex h-10 w-10 items-center justify-center text-cream/85 transition-colors hover:text-brown"
              aria-label={`Shopping cart, ${hydrated ? count : 0} items`}
            >
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <circle cx="9" cy="21" r="1.6" />
                <circle cx="19" cy="21" r="1.6" />
                <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57L23 6H5.12" />
              </svg>
              {hydrated && count > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-brown px-1 text-[10px] font-bold text-white">
                  {count}
                </span>
              )}
            </Link>

            <Link href="/shop" className="btn-fill hidden !px-6 !py-3 md:inline-flex">
              Order Now
            </Link>

            <button
              onClick={() => setOpen((v) => !v)}
              className="flex h-10 w-10 flex-col items-center justify-center gap-[5px] xl:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              <span className={`block h-[1.5px] w-6 bg-cream transition-transform duration-300 ${open ? "translate-y-[6.5px] rotate-45" : ""}`} />
              <span className={`block h-[1.5px] w-6 bg-cream transition-opacity duration-300 ${open ? "opacity-0" : ""}`} />
              <span className={`block h-[1.5px] w-6 bg-cream transition-transform duration-300 ${open ? "-translate-y-[6.5px] -rotate-45" : ""}`} />
            </button>
          </div>
        </div>
      </header>

      {/* mobile overlay menu */}
      <div
        className={`fixed inset-0 z-40 flex flex-col bg-charcoal transition-all duration-500 xl:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
        aria-hidden={!open}
      >
        <div className="container-site flex flex-1 flex-col justify-center gap-1 pt-24">
          {NAV.map((n, idx) => (
            <Link
              key={n.href}
              href={n.href}
              tabIndex={open ? 0 : -1}
              className={`group flex items-baseline gap-4 border-b border-white/8 py-4 transition-all duration-500 ${
                open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
              }`}
              style={{ transitionDelay: `${60 + idx * 40}ms` }}
            >
              <span className="font-serif text-[10px] text-brown">{String(idx + 1).padStart(2, "0")}</span>
              <span
                className={`font-serif text-[30px] transition-colors group-hover:text-brown ${
                  isActive(n.href) ? "text-brown" : "text-cream"
                }`}
              >
                {n.label}
              </span>
            </Link>
          ))}
          <div
            className={`mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 transition-all delay-300 duration-500 ${
              open ? "opacity-100" : "opacity-0"
            }`}
          >
            {me ? (
              <>
                <Link href={me.role === "admin" ? "/admin" : "/account"} tabIndex={open ? 0 : -1} className="btn-fill !px-6 !py-3">
                  My Account
                </Link>
                <form action={logoutAction}>
                  <button tabIndex={open ? 0 : -1} className="btn-ghost !px-6 !py-3">
                    Sign Out
                  </button>
                </form>
              </>
            ) : (
              <>
                <Link href="/login" tabIndex={open ? 0 : -1} className="btn-fill !px-6 !py-3">
                  Sign In
                </Link>
                <Link href="/register" tabIndex={open ? 0 : -1} className="btn-ghost !px-6 !py-3">
                  Create Account
                </Link>
              </>
            )}
          </div>
          <p className={`mt-8 text-[12px] tracking-[0.14em] text-cream/50 transition-all delay-500 duration-500 ${open ? "opacity-100" : "opacity-0"}`}>
            {SITE.phone} · {SITE.email}
          </p>
        </div>
      </div>
    </>
  );
}
