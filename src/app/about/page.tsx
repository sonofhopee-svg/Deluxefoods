import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import PageHero from "@/components/layout/page-hero";
import SectionHeading from "@/components/ui/section-heading";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "The story of Deluxe Foods — our mission, our values, our quality standards and where our food comes from. A premium restaurant and food supply company serving Nigeria.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Deluxe Foods",
    description: "One kitchen, one standard — the story behind Deluxe Foods.",
    images: ["/images/interior_1.jpg"],
  },
};

const VALUES = [
  {
    n: "01",
    title: "Craft",
    copy: "Every sauce is built from scratch, every protein butchered in-house, every plate finished by hand. Shortcuts are how good food becomes ordinary food.",
  },
  {
    n: "02",
    title: "Freshness",
    copy: "We buy what we need, when we need it. Proteins travel cold, produce arrives daily, and nothing is plated that we would not serve our own families.",
  },
  {
    n: "03",
    title: "Reliability",
    copy: "A delivery that arrives late, cold or short is a broken promise. Our operation is built on tracked orders, sealed packaging and honest timelines.",
  },
  {
    n: "04",
    title: "Hospitality",
    copy: "Food is how Nigerians show love. From the dining room to the delivery rider, every touchpoint should feel like being welcomed home.",
  },
  {
    n: "05",
    title: "Integrity",
    copy: "We describe products accurately, quote prices honestly and confirm every promise in writing. Your trust is part of the recipe.",
  },
];

const STANDARDS = [
  ["01", "Sourcing", "We buy from named, vetted farms and importers — never from anonymous middlemen — and every batch is checked on arrival."],
  ["02", "Kitchen discipline", "Colour-coded boards, temperature logs and a dedicated cold room. Our kitchen is audited the way we wish every kitchen was."],
  ["03", "Packaging", "Hot food travels hot-sealed, frozen goods travel cold-chain, and every parcel is packed to survive the journey, not just the photo."],
  ["04", "Accountability", "Every order is logged, timestamped and traceable — from the raw ingredient to the rider who knocked on your door."],
];

const TEAM = [
  { name: "Chef Ifeanyi Ade", role: "Executive Chef", img: "/images/team_chef_1.jpg" },
  { name: "Blessing Osaro", role: "Head of Catering", img: "/images/team_chef_2.jpg" },
  { name: "Kelvin Nwachukwu", role: "Supply & Logistics Lead", img: "/images/team_chef_3.jpg" },
  { name: "Amara Johnson", role: "Guest Experience", img: "/images/waiter_3.jpg" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="— About Us —"
        title="One kitchen. One standard."
        lead="The story behind Deluxe Foods — and the promise we make to every plate we serve and every parcel we ship."
        image="/images/interior_2.jpg"
      />

      {/* STORY */}
      <section className="band-white py-20 lg:py-28">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="relative">
            <div className="img-frame relative aspect-[4/5] max-w-[520px]">
              <Image
                src="/images/chef_1.jpg"
                alt="A Deluxe Foods chef at work in the kitchen"
                fill
                sizes="(max-width: 1024px) 100vw, 520px"
                className="object-cover"
              />
            </div>
            <div className="absolute -left-4 -top-4 -z-10 hidden h-full w-full border border-brown/40 sm:block lg:-left-8 lg:-top-8" aria-hidden="true" />
          </div>
          <div>
            <p className="eyebrow justify-start">— Our Story —</p>
            <h2 className="mt-5 text-[clamp(1.9rem,4vw,3rem)] font-medium leading-[1.15] text-charcoal">
              It started with a Sunday pot of <span className="italic text-brown">smoky jollof.</span>
            </h2>
            <div className="mt-6 space-y-5 text-[15px] leading-relaxed text-muted">
              <p>
                Deluxe Foods grew out of a family kitchen where Sunday jollof was treated with the
                seriousness of a ceremony — wood fire, patient stirring, and a queue of relatives
                waiting with plates. Our founders, a trained chef and a logistics professional,
                looked at that pot and asked a simple question: why should this standard be a
                Sunday-only event?
              </p>
              <p>
                The answer became the three businesses inside one brand. First, a restaurant where
                Nigerian food is served with fine-dining craft. Second, an online market that puts
                our kitchen&rsquo;s raw materials — rice, spices, oils, proteins — into homes
                across the country. Third, a supply and logistics desk that delivers for offices,
                events and businesses at wholesale scale.
              </p>
              <p>
                What has not changed is the pot: the same fire, the same patience, the same
                refusal to serve anything we would not queue for ourselves.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* MISSION & VISION — dark band */}
      <section className="relative overflow-hidden py-24 lg:py-28">
        <Image src="/images/interior_3.jpg" alt="" fill sizes="100vw" className="object-cover opacity-30" />
        <div className="absolute inset-0 bg-charcoal/85" aria-hidden="true" />
        <div className="container-site relative z-10 grid gap-10 lg:grid-cols-2">
          <div className="border border-cream/12 bg-charcoal/70 p-10 backdrop-blur-sm">
            <p className="eyebrow justify-start">— Our Mission —</p>
            <p className="mt-5 font-serif text-[clamp(1.4rem,2.6vw,1.9rem)] leading-[1.4] text-cream">
              To serve the food Nigeria loves at the standard it deserves — at our tables, in your
              homes, and in the businesses that feed thousands every day.
            </p>
          </div>
          <div className="border border-cream/12 bg-charcoal/70 p-10 backdrop-blur-sm">
            <p className="eyebrow justify-start">— Our Vision —</p>
            <p className="mt-5 font-serif text-[clamp(1.4rem,2.6vw,1.9rem)] leading-[1.4] text-cream">
              To become the name Nigerians trust when food matters — from a quiet family dinner to
              a national supply contract.
            </p>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="band-cream py-20 lg:py-28">
        <div className="container-site">
          <SectionHeading
            eyebrow="— Our Values —"
            title="Five things we refuse to compromise"
            lead="They sound simple. Keeping them, at scale, every day, is the whole job."
          />
          <div className="mt-14 grid gap-x-14 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {VALUES.map((v) => (
              <div key={v.n} className="border-t border-brown/40 pt-6">
                <span className="font-serif text-[20px] italic text-brown">{v.n}</span>
                <h3 className="mt-2 font-serif text-[23px] text-charcoal">{v.title}</h3>
                <p className="mt-3 text-[14px] leading-relaxed text-muted">{v.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* QUALITY STANDARDS — split */}
      <section className="band-white py-20 lg:py-28">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="order-2 lg:order-1">
            <p className="eyebrow justify-start">— Quality Standards —</p>
            <h2 className="mt-5 text-[clamp(1.9rem,4vw,3rem)] font-medium leading-[1.15] text-charcoal">
              How we keep the standard, <span className="italic text-brown">order after order.</span>
            </h2>
            <ol className="mt-8">
              {STANDARDS.map(([n, t, c]) => (
                <li key={n} className="flex gap-6 border-b border-dashed border-ink/15 py-6 first:pt-0 last:border-0">
                  <span className="font-serif text-[22px] italic text-brown">{n}</span>
                  <div>
                    <h3 className="font-serif text-[20px] text-charcoal">{t}</h3>
                    <p className="mt-1.5 text-[14px] leading-relaxed text-muted">{c}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="order-1 lg:order-2">
            <div className="img-frame relative aspect-[4/3]">
              <Image
                src="/images/chef_2.jpg"
                alt="Kitchen discipline — plating at the pass"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="mt-4 grid grid-cols-2 gap-4">
              <div className="img-frame relative aspect-[4/3]">
                <Image src="/images/chef_3.jpg" alt="Fresh produce checked on arrival" fill sizes="25vw" className="object-cover" />
              </div>
              <div className="img-frame relative aspect-[4/3]">
                <Image src="/images/spices_2.jpg" alt="House-blended spices ground weekly" fill sizes="25vw" className="object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SOURCING */}
      <section className="band-beige py-20 lg:py-28">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="img-frame relative aspect-[4/3]">
            <Image
              src="/images/table_spread_3.jpg"
              alt="Raw ingredients staged before preparation"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div>
            <p className="eyebrow justify-start">— Food Sourcing —</p>
            <h2 className="mt-5 text-[clamp(1.9rem,4vw,3rem)] font-medium leading-[1.15] text-charcoal">
              We know every farm our food <span className="italic text-brown">came from.</span>
            </h2>
            <div className="mt-6 space-y-5 text-[15px] leading-relaxed text-muted">
              <p>
                Rice, grains and dry goods come from named importers with batch documentation.
                Fresh produce is bought daily from market suppliers we have worked with for years
                and who know our rejection standards. Proteins arrive through cold-chain partners
                whose temperature records we audit.
              </p>
              <p>
                Our spice blends — the suya yaji, the curry-thyme mix, the pepper bases — are
                ground in-house every week, because a spice that has sat in a warehouse for six
                months tastes like it. When you buy a tin of our yaji from the online shop, it is
                the same blend our grill line used that morning.
              </p>
              <p>
                We do not claim certifications we have not earned. What we offer instead is a
                simple deal: traceable suppliers, dated stock, and a kitchen you can visit.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PHILOSOPHY QUOTE */}
      <section className="relative overflow-hidden py-24 lg:py-32">
        <Image src="/images/table_spread_2.jpg" alt="" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-charcoal/80" aria-hidden="true" />
        <div className="container-site relative z-10 max-w-3xl text-center">
          <p className="eyebrow justify-center">— Our Philosophy —</p>
          <p className="mt-8 font-serif text-[clamp(1.6rem,3.4vw,2.5rem)] italic leading-[1.4] text-cream">
            “Good food is a chain of small honest decisions — the farm, the fire, the packaging,
            the rider. Break one link and the guest tastes it.”
          </p>
          <p className="mt-6 text-[12px] font-semibold uppercase tracking-[0.3em] text-brown">
            The Deluxe Foods Kitchen Charter
          </p>
        </div>
      </section>

      {/* TEAM */}
      <section className="band-white py-20 lg:py-28">
        <div className="container-site">
          <SectionHeading
            eyebrow="— Our Team —"
            title="The people behind the plates"
            lead="Chefs, packers, account managers and riders — led by people who have run kitchens and supply chains at scale."
          />
          <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM.map((m) => (
              <div key={m.name} className="text-center">
                <div className="mx-auto h-44 w-44 overflow-hidden rounded-full">
                  <Image
                    src={m.img}
                    alt={`Portrait of ${m.name}`}
                    width={352}
                    height={352}
                    className="h-full w-full object-cover"
                  />
                </div>
                <h3 className="mt-5 font-serif text-[20px] text-charcoal">{m.name}</h3>
                <p className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-brown">{m.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="band-cream py-16 text-center">
        <div className="container-site">
          <p className="eyebrow justify-center">— Come Along —</p>
          <h2 className="mx-auto mt-4 max-w-2xl text-[clamp(1.8rem,3.8vw,2.6rem)] font-medium leading-[1.2] text-charcoal">
            Taste the standard — at the restaurant, or through your letterbox.
          </h2>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/menu" className="btn-fill">
              See the Menu
            </Link>
            <Link href="/shop" className="btn-brown-ghost">
              Visit the Shop
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
