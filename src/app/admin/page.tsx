import Link from "next/link";
import { getAdminStats, getAllOrders } from "@/lib/queries";
import { formatNaira, formatDateTime, statusLabel } from "@/lib/format";

export default async function AdminDashboard() {
  const stats = getAdminStats();
  const orders = getAllOrders(8);

  const cards = [
    { label: "Orders (all time)", value: String(stats.orders), href: "/admin/orders" },
    { label: "Recorded revenue", value: formatNaira(stats.revenue), href: "/admin/orders" },
    { label: "Active products", value: String(stats.products), href: "/admin/products" },
    { label: "New enquiries", value: String(stats.newEnquiries), href: "/admin/enquiries" },
  ];

  return (
    <div className="text-cream">
      <h1 className="font-serif text-[28px]">Dashboard</h1>
      <p className="mt-2 text-[13.5px] text-cream/50">
        Live figures from the order database — revenue counts paid and pay-on-delivery orders.
      </p>

      <div className="mt-8 grid gap-px overflow-hidden border border-cream/12 bg-cream/10 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c) => (
          <Link key={c.label} href={c.href} className="bg-charcoal p-7 transition-colors hover:bg-charcoal/70">
            <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-brown">{c.label}</p>
            <p className="mt-3 font-serif text-[30px]">{c.value}</p>
          </Link>
        ))}
      </div>

      {stats.lowStock > 0 && (
        <div className="mt-6 border border-amber-400/40 bg-amber-400/10 px-6 py-4 text-[13.5px] text-amber-200">
          {stats.lowStock} product{stats.lowStock === 1 ? "" : "s"} below 20 units of stock —{" "}
          <Link href="/admin/products" className="underline">
            review inventory
          </Link>
          .
        </div>
      )}

      <h2 className="mt-12 font-serif text-[22px]">Latest orders</h2>
      <div className="mt-5 overflow-x-auto border border-cream/12">
        <table className="w-full min-w-[640px] text-left text-[13.5px]">
          <thead>
            <tr className="border-b border-cream/12 text-[10.5px] uppercase tracking-[0.2em] text-cream/45">
              <th className="px-5 py-3.5">Order</th>
              <th className="px-5 py-3.5">Customer</th>
              <th className="px-5 py-3.5">Placed</th>
              <th className="px-5 py-3.5">Status</th>
              <th className="px-5 py-3.5 text-right">Total</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id} className="border-b border-cream/8 last:border-0">
                <td className="px-5 py-3.5">
                  <Link href={`/admin/orders`} className="text-brown hover:underline">
                    {o.order_number}
                  </Link>
                </td>
                <td className="px-5 py-3.5 text-cream/80">{o.customer_name}</td>
                <td className="px-5 py-3.5 text-cream/60">{formatDateTime(o.created_at)}</td>
                <td className="px-5 py-3.5">
                  <span className="text-cream/80">{statusLabel(o.status)}</span>
                  <span className="ml-2 text-[10px] uppercase tracking-[0.16em] text-cream/40">{o.payment_status.replace("_", " ")}</span>
                </td>
                <td className="px-5 py-3.5 text-right text-cream/90">{formatNaira(o.total)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
