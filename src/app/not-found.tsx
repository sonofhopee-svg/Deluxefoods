import Link from "next/link";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[70vh] items-center justify-center overflow-hidden bg-charcoal py-24">
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-20"
        style={{ backgroundImage: "url(/images/interior_2.jpg)" }}
        aria-hidden="true"
      />
      <div className="container-site relative z-10 text-center">
        <p className="eyebrow justify-center">— Lost in the Kitchen? —</p>
        <h1 className="mt-6 font-serif text-[clamp(3rem,8vw,5.5rem)] leading-none text-cream">
          404<span className="italic text-brown">…</span>
        </h1>
        <p className="mx-auto mt-6 max-w-md text-[15px] leading-relaxed text-cream/65">
          This page is not on today&rsquo;s menu. The page you are looking for may have been moved,
          renamed, or is still being plated.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <Link href="/" className="btn-fill">
            Back to Home
          </Link>
          <Link href="/menu" className="btn-ghost">
            See the Menu
          </Link>
        </div>
      </div>
    </section>
  );
}
