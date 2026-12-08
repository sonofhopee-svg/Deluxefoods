import type { Metadata } from "next";
import PageHero from "@/components/layout/page-hero";
import { ContactForm } from "@/components/forms/enquiry-forms";
import { SITE } from "@/lib/format";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Deluxe Foods — phone, email, WhatsApp, business hours and enquiry form for orders, catering, supply and general questions.",
  alternates: { canonical: "/contact" },
  openGraph: { title: "Contact Us — Deluxe Foods", images: ["/images/waiter_2.jpg"] },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="— Contact Us —"
        title="Talk to a human, get a real answer."
        lead="Orders, events, supply contracts or feedback — every message reaches a named member of our team."
        image="/images/waiter_2.jpg"
      />

      {/* info cards */}
      <section className="band-white py-16 lg:py-20">
        <div className="container-site grid gap-px overflow-hidden border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="bg-white p-8">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.28em] text-brown">Call Us</h2>
            <a href={SITE.phoneHref} className="mt-4 block font-serif text-[20px] text-charcoal transition-colors hover:text-brown">
              {SITE.phone}
            </a>
            <p className="mt-2 text-[12.5px] text-muted">Mon – Sat from 10AM · Sun from 12PM</p>
          </div>
          <div className="bg-white p-8">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.28em] text-brown">Email</h2>
            <a href={`mailto:${SITE.email}`} className="mt-4 block font-serif text-[19px] text-charcoal transition-colors hover:text-brown">
              {SITE.email}
            </a>
            <p className="mt-2 text-[12.5px] text-muted">Replies within one business day</p>
          </div>
          <div className="bg-white p-8">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.28em] text-brown">WhatsApp</h2>
            <a
              href={SITE.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 block font-serif text-[19px] text-charcoal transition-colors hover:text-brown"
            >
              Message our desk
            </a>
            <p className="mt-2 text-[12.5px] text-muted">Quick order updates & support</p>
          </div>
          <div className="bg-white p-8">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.28em] text-brown">Opening Hours</h2>
            <ul className="mt-4 space-y-2">
              {SITE.hours.map((h) => (
                <li key={h.days} className="flex justify-between gap-3 text-[13px]">
                  <span className="text-ink/60">{h.days}</span>
                  <span className="text-charcoal">{h.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* location note — honest placeholder */}
      <section className="band-cream py-14">
        <div className="container-site">
          <div className="grid items-center gap-8 border border-brown/30 bg-white p-8 sm:grid-cols-[auto_1fr] lg:p-10">
            <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="text-brown" aria-hidden="true">
              <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <div>
              <h2 className="font-serif text-[22px] text-charcoal">Our dining room address</h2>
              <p className="mt-2 max-w-3xl text-[14.5px] leading-relaxed text-muted">
                We are finalising our public location listing and will publish the exact street
                address here shortly. In the meantime, dine-in reservations and delivery areas are
                confirmed directly by phone or WhatsApp — we will share the address, hours and
                parking details the moment you book.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* form */}
      <section className="band-white py-20 lg:py-24">
        <div className="container-site grid gap-12 lg:grid-cols-5 lg:gap-16">
          <div className="lg:col-span-2">
            <p className="eyebrow justify-start">— Send a Message —</p>
            <h2 className="mt-5 text-[clamp(1.9rem,4vw,2.9rem)] font-medium leading-[1.15] text-charcoal">
              Questions, feedback or <span className="italic text-brown">a special request?</span>
            </h2>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-muted">
              This form reaches our guest experience team directly. If it is about an existing
              order, include your order number (it starts with “DF-”) — or use the{" "}
              <a href="/track-order" className="link-underline">
                tracking page
              </a>{" "}
              for live status.
            </p>
            <div className="mt-10 space-y-6 border-t border-dashed border-ink/20 pt-8">
              {[
                ["Existing orders", "Use the order number from your confirmation — it is the fastest route to a specific answer."],
                ["Corporate & events", "Head to the Corporate page for a structured quote, or just say the word here."],
                ["Urgent delivery issues", "Call the number above — phone is always fastest for something still moving."],
              ].map(([t, c]) => (
                <div key={t}>
                  <h3 className="text-[11px] font-semibold uppercase tracking-[0.26em] text-brown">{t}</h3>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted">{c}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-3">
            <div className="border border-ink/10 bg-white p-7 sm:p-10">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
