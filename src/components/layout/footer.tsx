import Link from "next/link";
import { SITE } from "@/lib/format";

const SOCIALS = [
  { label: "Instagram", href: "https://instagram.com/deluxefoodsng", icon: "M12 2.2c3.2 0 3.6 0 4.9.07 3.25.15 4.77 1.7 4.92 4.92.06 1.27.07 1.65.07 4.86s-.01 3.6-.07 4.86c-.15 3.23-1.66 4.77-4.92 4.92-1.3.07-1.7.07-4.9.07s-3.6 0-4.86-.07c-3.26-.15-4.77-1.7-4.92-4.92C2.2 15.6 2.2 15.2 2.2 12s0-3.6.07-4.86C2.42 3.9 3.94 2.4 7.14 2.27 8.4 2.2 8.8 2.2 12 2.2zm0 3.7a6.1 6.1 0 1 0 0 12.2 6.1 6.1 0 0 0 0-12.2zm0 10.06a3.96 3.96 0 1 1 0-7.92 3.96 3.96 0 0 1 0 7.92zm6.34-10.3a1.43 1.43 0 1 0 0-2.85 1.43 1.43 0 0 0 0 2.85z" },
  { label: "Facebook", href: "https://facebook.com/deluxefoodsng", icon: "M13.5 21.9v-8h2.7l.4-3.1h-3.1V8.8c0-.9.25-1.5 1.54-1.5h1.65V4.5c-.28-.04-1.26-.12-2.4-.12-2.37 0-4 1.45-4 4.1v2.3H7.6v3.1h2.68v8h3.22z" },
  { label: "X", href: "https://x.com/deluxefoodsng", icon: "M17.8 3h3.1l-6.8 7.8L22 21h-6.3l-4.9-6.4L5.2 21H2.1l7.3-8.3L2 3h6.4l4.4 5.9L17.8 3zm-1.1 16.1h1.7L7.5 4.8H5.7l11 14.3z" },
  { label: "WhatsApp", href: SITE.whatsapp, icon: "M12.04 2a9.9 9.9 0 0 0-8.55 14.9L2 22l5.25-1.38A9.9 9.9 0 1 0 12.04 2zm0 1.8a8.1 8.1 0 1 1-4.1 15.09l-.3-.17-3.12.82.83-3.04-.2-.31a8.1 8.1 0 0 1 6.9-12.4zm-3.1 4.1c-.2 0-.5.07-.77.37-.27.3-1.02 1-1.02 2.4 0 1.42 1.03 2.78 1.17 2.97.14.2 2 3.2 4.95 4.35 2.45.97 2.95.78 3.48.73.53-.05 1.72-.7 1.97-1.39.24-.68.24-1.27.17-1.39-.07-.12-.27-.2-.56-.34-.3-.15-1.72-.85-1.98-.95-.27-.1-.46-.14-.66.15-.2.3-.77.95-.94 1.14-.17.2-.35.22-.64.08-.3-.15-1.24-.46-2.36-1.46a8.9 8.9 0 0 1-1.63-2.03c-.17-.3-.02-.46.13-.6.13-.14.3-.37.45-.55.15-.2.2-.34.3-.54.1-.2.05-.37-.02-.52-.08-.15-.68-1.62-.93-2.22-.24-.58-.5-.5-.66-.51l-.55-.02z" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-coal text-cream">
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-[0.13]"
        style={{ backgroundImage: "url(/images/interior_3.jpg)" }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-coal/60 via-transparent to-coal/80" aria-hidden="true" />

      <div className="container-site relative z-10">
        <div className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4 lg:gap-8 lg:py-20">
          {/* brand */}
          <div>
            <p className="font-serif text-[28px] tracking-[0.06em]">
              Deluxe <span className="italic text-brown">Foods</span>
            </p>
            <p className="mt-1 text-[8.5px] font-semibold uppercase tracking-[0.52em] text-cream/50">
              Restaurant & Supply Co.
            </p>
            <p className="mt-6 max-w-xs text-[14px] leading-relaxed text-cream/65">
              A premium restaurant, online food market and supply partner — serving beautifully
              prepared meals to families, offices and businesses across Nigeria.
            </p>
            <div className="mt-7 flex gap-3">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex h-10 w-10 items-center justify-center border border-cream/15 text-cream/60 transition-all hover:border-brown hover:bg-brown hover:text-white"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d={s.icon} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* explore */}
          <nav aria-label="Footer">
            <h3 className="text-[12px] font-semibold uppercase tracking-[0.3em] text-brown">Explore</h3>
            <ul className="mt-6 space-y-3 text-[14.5px] text-cream/70">
              {[
                ["Our Story", "/about"],
                ["Restaurant Menu", "/menu"],
                ["Online Shop", "/shop"],
                ["Corporate & Catering", "/corporate-orders"],
                ["Delivery & Logistics", "/delivery-logistics"],
                ["Special Offers", "/offers"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="transition-colors hover:text-brown">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* customer care */}
          <nav aria-label="Customer care">
            <h3 className="text-[12px] font-semibold uppercase tracking-[0.3em] text-brown">Customer Care</h3>
            <ul className="mt-6 space-y-3 text-[14.5px] text-cream/70">
              {[
                ["Track Your Order", "/track-order"],
                ["Shopping Cart", "/cart"],
                ["Your Account", "/account"],
                ["Contact Us", "/contact"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="transition-colors hover:text-brown">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[12px] leading-relaxed text-cream/40">
              Payments are processed securely through Paystack & Flutterwave. Card details never
              touch our servers.
            </p>
          </nav>

          {/* contact + hours */}
          <div>
            <h3 className="text-[12px] font-semibold uppercase tracking-[0.3em] text-brown">Contact & Hours</h3>
            <ul className="mt-6 space-y-3 text-[14.5px] text-cream/70">
              <li>
                <a href={SITE.phoneHref} className="transition-colors hover:text-brown">
                  {SITE.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE.email}`} className="transition-colors hover:text-brown">
                  {SITE.email}
                </a>
              </li>
              {SITE.hours.map((h) => (
                <li key={h.days} className="flex justify-between gap-4 border-b border-cream/10 pb-2">
                  <span>{h.days}</span>
                  <span className="text-cream/90">{h.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-cream/10 py-7 text-[12px] tracking-[0.14em] text-cream/40 sm:flex-row">
          <p>© {new Date().getFullYear()} Deluxe Foods. All rights reserved.</p>
          <p className="text-center">
            Fine Dining · Online Ordering · Catering · Wholesale Supply · Logistics
          </p>
        </div>
      </div>
    </footer>
  );
}
