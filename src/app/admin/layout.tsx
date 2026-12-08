import Link from "next/link";
import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { requireAdmin } from "@/lib/auth";
import { logoutAction } from "@/lib/actions";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

const NAV = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/orders", label: "Orders" },
  { href: "/admin/products", label: "Products" },
  { href: "/admin/enquiries", label: "Enquiries" },
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const admin = await requireAdmin();
  if (!admin) redirect("/login");

  return (
    <div className="min-h-screen bg-coal">
      <div className="border-b border-cream/10">
        <div className="container-site flex h-16 items-center justify-between gap-6">
          <div className="flex items-center gap-8">
            <Link href="/admin" className="font-serif text-[18px] text-cream">
              Deluxe <span className="italic text-brown">Admin</span>
            </Link>
            <nav className="hidden gap-5 md:flex" aria-label="Admin">
              {NAV.map((n) => (
                <Link key={n.href} href={n.href} className="text-[11.5px] font-semibold uppercase tracking-[0.2em] text-cream/60 transition-colors hover:text-brown">
                  {n.label}
                </Link>
              ))}
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-[12px] text-cream/50">{admin.email}</span>
            <Link href="/" className="text-[11.5px] font-semibold uppercase tracking-[0.2em] text-cream/60 hover:text-brown">
              Site ↗
            </Link>
            <form action={logoutAction}>
              <button className="border border-cream/25 px-4 py-2 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-cream/70 transition-colors hover:border-brown hover:text-brown">
                Sign Out
              </button>
            </form>
          </div>
        </div>
      </div>
      <div className="container-site py-10">
        <div className="mb-8 flex gap-5 overflow-x-auto md:hidden">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="shrink-0 text-[11px] font-semibold uppercase tracking-[0.2em] text-cream/60">
              {n.label}
            </Link>
          ))}
        </div>
        {children}
      </div>
    </div>
  );
}
