"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const QUOTES = [
  {
    quote:
      "We switched our office lunch supply to Deluxe Foods two years ago and the consistency is remarkable. Every Friday, fifty trays arrive hot, labelled and on time.",
    name: "Adaeze Kalu",
    role: "Operations Lead, Techpoint Systems",
  },
  {
    quote:
      "The smoked jollof tastes exactly the way it did at our wedding when Deluxe catered it — and having it delivered on a quiet Sunday is the family treat now.",
    name: "Tunde & Halima Bakare",
    role: "Restaurant Customers",
  },
  {
    quote:
      "Their spices and rice quality made me stop buying elsewhere. Orders arrive sealed, dated and exactly as described — that matters for my kitchen.",
    name: "Chef Marcus Obi",
    role: "Wholesale Buyer",
  },
];

export default function TestimonialSlider({ image }: { image: string }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % QUOTES.length), 8000);
    return () => clearInterval(t);
  }, [paused]);

  const go = (dir: number) => setIndex((i) => (i + dir + QUOTES.length) % QUOTES.length);
  const q = QUOTES[index];

  return (
    <section
      className="relative overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-label="Customer testimonials"
    >
      <Image src={image} alt="" fill sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-charcoal/78" aria-hidden="true" />

      <div className="container-site relative z-10 flex min-h-[440px] flex-col items-center justify-center py-20 text-center lg:min-h-[520px]">
        <svg width="34" height="26" viewBox="0 0 34 26" className="text-brown/80" aria-hidden="true">
          <path
            d="M0 26V13.5C0 5.9 4.6.9 12.6 0l1.3 4.1c-4.4 1-6.8 3.5-7 7.4H13V26H0zm21 0V13.5C21 5.9 25.6.9 33.6 0l1.3 4.1c-4.4 1-6.8 3.5-7 7.4H34V26H21z"
            fill="currentColor"
            transform="scale(0.9)"
          />
        </svg>
        <blockquote key={index} className="mt-8 max-w-3xl animate-[fadeIn_0.6s_ease]">
          <p className="font-serif text-[clamp(1.4rem,3vw,2rem)] italic leading-[1.45] text-cream">
            “{q.quote}”
          </p>
          <footer className="mt-8">
            <p className="text-[12px] font-semibold uppercase tracking-[0.3em] text-brown">{q.name}</p>
            <p className="mt-1.5 text-[12px] tracking-[0.14em] text-cream/55">{q.role}</p>
          </footer>
        </blockquote>

        <div className="mt-10 flex items-center gap-4">
          <button
            onClick={() => go(-1)}
            aria-label="Previous testimonial"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/30 text-cream/80 transition-colors hover:border-brown hover:bg-brown hover:text-white"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <div className="flex gap-2">
            {QUOTES.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                aria-label={`Testimonial ${i + 1}`}
                className={`h-1.5 transition-all duration-300 ${i === index ? "w-8 bg-brown" : "w-1.5 bg-cream/30"}`}
              />
            ))}
          </div>
          <button
            onClick={() => go(1)}
            aria-label="Next testimonial"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/30 text-cream/80 transition-colors hover:border-brown hover:bg-brown hover:text-white"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M9 6l6 6-6 6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
