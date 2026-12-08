import Link from "next/link";
import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { getSessionUser } from "@/lib/auth";
import { getUserOrders } from "@/lib/queries";
import { logoutAction } from "@/lib/actions";
import { formatNaira, formatDateTime, statusLabel } from "@/lib/format";

export const metadata: Metadata = {
  title: "My Account",
  description: "Your Deluxe Foods profile, order history and tracking links.",
  robots: { index: false, follow: false },
};

const STATUS_STYLES: Record<string, string> = {
  confirmed: "bg-beige text-ink",
  processing: "bg-blue-100 text-blue-900",
  preparation: "bg-amber-100 text-amber-900",
  dispatched: "bg-purple-100 text-purple-900",
  out_for_delivery: "bg-sky-100 text-sky-900",
  delivered: "bg-emerald-100 text-emerald-900",
};

export default async function AccountPage() {
  const user = await getSessionUser();
  if (!user) redirect("/login");

  const orders = getUserOrders(user.id);

  return (
    <section className="band-cream py-14 lg:py-20">
      <div className="container-site">
        <div className="flex flex-wrap items-start justify-between gap-6">
          <div>
            <p className="eyebrow justify-start">— My Account —</p>
            <h1 className="mt-4 font-serif text-[clamp(2rem,4vw,2.8rem)] text-charcoal">
              Hello, {user.name.split(" ")[0]}.
            </h1>
            <p className="mt-2 text-[14px] text-muted">
              {user.email}
              {user.phone ? ` · ${user.phone}` : ""} · Member since{" "}
              {formatDateTime(user.created_at).split(",")[0]}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            {user.role === "admin" && (
              <Link href="/admin" className="btn-fill !px-6 !py-3">
                Admin Dashboard
              </Link>
            )}
            <form action={logoutAction}>
              <button type="submit" className="btn-outline !px-6 !py-3">
                Sign Out
              </button>
            </form>
          </div>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-3">
          {/* orders history */}
          <div className="lg:col-span-2">
            <h2 className="font-serif text-[24px] text-charcoal">Order history</h2>
            {orders.length === 0 ? (
              <div className="mt-6 border border-ink/12 bg-white p-10 text-center">
                <p className="text-[15px] text-muted">No orders yet — your first one is the hardest.</p>
                <Link href="/menu" className="btn-fill mt-6">
                  Start with the Menu
                </Link>
              </div>
            ) : (
              <ul className="mt-6 space-y-4">
                {orders.map((o) => (
                  <li key={o.id} className="border border-ink/12 bg-white p-6">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <Link href={`/track-order?number=${o.order_number}`} className="font-serif text-[19px] text-charcoal transition-colors hover:text-brown">
                          {o.order_number}
                        </Link>
                        <p className="mt-1 text-[12.5px] text-ink/50">
                          {formatDateTime(o.created_at)} · {formatNaira(o.total)} ·{" "}
                          {o.payment_method === "pay_on_delivery" ? "Pay on delivery" : o.payment_method}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className={`px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] ${STATUS_STYLES[o.status] ?? "bg-cream text-ink"}`}>
                          {statusLabel(o.status)}
                        </span>
                        <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-brown">
                          {o.payment_status.replace("_", " ")}
                        </span>
                      </div>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-3 border-t border-dashed border-ink/15 pt-4">
                      <Link href={`/track-order?number=${o.order_number}`} className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brown hover:text-brown-dark">
                        Track Order →
                      </Link>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* profile + help */}
          <div className="space-y-6">
            <div className="border border-ink/12 bg-white p-7">
              <h2 className="font-serif text-[20px] text-charcoal">Profile</h2>
              <dl className="mt-5 space-y-3 text-[13.5px]">
                <div className="flex justify-between gap-3">
                  <dt className="text-ink/50">Name</dt>
                  <dd className="text-ink/80">{user.name}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-ink/50">Email</dt>
                  <dd className="truncate text-ink/80">{user.email}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-ink/50">Phone</dt>
                  <dd className="text-ink/80">{user.phone || "—"}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-ink/50">Account type</dt>
                  <dd className="text-ink/80 capitalize">{user.role}</dd>
                </div>
              </dl>
            </div>
            <div className="border border-ink/12 bg-white p-7">
              <h2 className="font-serif text-[20px] text-charcoal">Quick actions</h2>
              <ul className="mt-4 space-y-2.5 text-[13.5px]">
                {[
                  ["Track any order", "/track-order"],
                  ["Browse current offers", "/offers"],
                  ["Corporate & catering desk", "/corporate-orders"],
                  ["Contact support", "/contact"],
                ].map(([label, href]) => (
                  <li key={href}>
                    <Link href={href} className="link-underline">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
