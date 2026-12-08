import Image from "next/image";
import Link from "next/link";

export default function PageHero({
  eyebrow,
  title,
  lead,
  image,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  image: string;
}) {
  return (
    <section className="relative flex min-h-[54vh] items-end overflow-hidden bg-charcoal pb-16 pt-40 lg:min-h-[60vh] lg:pb-24">
      <Image
        src={image}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-60"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/45 to-charcoal/25" aria-hidden="true" />
      <div className="container-site relative z-10">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-5 max-w-3xl text-[clamp(2.4rem,6vw,4.2rem)] font-medium leading-[1.08] text-cream text-shadow-hero">
          {title}
        </h1>
        {lead && <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-cream/70">{lead}</p>}
        <nav aria-label="Breadcrumb" className="mt-7 flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-cream/45">
          <Link href="/" className="transition-colors hover:text-brown">
            Home
          </Link>
          <span aria-hidden="true" className="text-brown">—</span>
          <span className="text-cream/70">{title.replace(/<[^>]+>/g, "")}</span>
        </nav>
      </div>
    </section>
  );
}
