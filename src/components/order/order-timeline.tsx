import { ORDER_STEPS, formatDateTime, statusLabel } from "@/lib/format";
import { cn } from "@/lib/cn";
import type { OrderEvent, OrderStatus } from "@/types";

/**
 * Vertical status timeline rendered from real order events.
 * Server-safe presentational component (also used inside client pages).
 */
export default function OrderTimeline({
  status,
  events,
}: {
  status: OrderStatus;
  events: OrderEvent[];
}) {
  const currentIndex = ORDER_STEPS.findIndex((s) => s.key === status);
  const eventFor = (key: string) => events.find((e) => e.status === key);

  return (
    <ol className="relative border-l border-ink/15 pl-8">
      {ORDER_STEPS.map((step, i) => {
        const event = eventFor(step.key);
        const done = i <= currentIndex;
        const isCurrent = i === currentIndex;
        return (
          <li key={step.key} className="relative pb-9 last:pb-0">
            <span
              className={cn(
                "absolute -left-[41px] top-0 flex h-5.5 w-5.5 items-center justify-center rounded-full border-2",
                done ? "border-brown bg-brown text-white" : "border-ink/25 bg-white text-transparent"
              )}
              aria-hidden="true"
            >
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2">
                <path d="M20 6 9 17l-5-5" />
              </svg>
            </span>
            <div className="flex flex-wrap items-baseline gap-x-3">
              <h3
                className={cn(
                  "font-serif text-[19px]",
                  isCurrent ? "text-brown" : done ? "text-charcoal" : "text-ink/35"
                )}
              >
                {step.label}
                {isCurrent && <span className="ml-2 align-middle text-[9.5px] font-sans font-semibold uppercase tracking-[0.22em] text-brown">Current</span>}
              </h3>
              {event && (
                <time className="text-[12px] tracking-[0.06em] text-ink/45" dateTime={event.created_at}>
                  {formatDateTime(event.created_at)}
                </time>
              )}
            </div>
            <p className={cn("mt-1 text-[13.5px] leading-relaxed", event ? "text-muted" : "text-ink/35")}>
              {event?.note || step.blurb}
            </p>
          </li>
        );
      })}
    </ol>
  );
}

export function OrderNotFound({ number }: { number?: string }) {
  return (
    <div className="border border-ink/15 bg-white p-10 text-center">
      <p className="font-serif text-[24px] text-charcoal">We could not find that order.</p>
      <p className="mx-auto mt-3 max-w-md text-[14px] leading-relaxed text-muted">
        {number
          ? `No order matches “${number}”. Check the number on your confirmation email or message — it starts with “DF-”.`
          : "Enter the order number from your confirmation — it starts with “DF-”."}
      </p>
      <p className="mx-auto mt-3 max-w-md text-[12.5px] text-ink/45">
        Still stuck? Message us on WhatsApp or call the number on the Contact page and we will
        look it up with you.
      </p>
    </div>
  );
}

export { statusLabel };
