import type { Metadata } from "next";
import PageHero from "@/components/layout/page-hero";
import TrackOrderClient from "@/components/order/track-order-client";

export const metadata: Metadata = {
  title: "Track Your Order",
  description:
    "Track your Deluxe Foods order live — confirmation, processing, preparation, dispatch, delivery. Real status records, updated by our operations team.",
  alternates: { canonical: "/track-order" },
};

export default async function TrackOrderPage({
  searchParams,
}: {
  searchParams: Promise<{ number?: string }>;
}) {
  const { number } = await searchParams;
  return (
    <>
      <PageHero
        eyebrow="— Track Your Order —"
        title="Where is my food? Exactly here."
        lead="Enter your order number to see its live status — from confirmation to the knock on your door."
        image="/images/delivery_bike_1.jpg"
      />
      <section className="band-cream py-20 lg:py-24">
        <div className="container-site">
          <TrackOrderClient initialNumber={number} />
        </div>
      </section>
    </>
  );
}
