import { getEnquiries } from "@/lib/queries";
import { markEnquiryAction } from "@/lib/admin-actions";
import { formatDateTime } from "@/lib/format";

const TYPE_LABELS: Record<string, string> = {
  contact: "Contact message",
  corporate: "Corporate enquiry",
  logistics: "Logistics quote",
};

export default async function AdminEnquiriesPage() {
  const enquiries = getEnquiries();

  return (
    <div className="text-cream">
      <h1 className="font-serif text-[28px]">Enquiries</h1>
      <p className="mt-2 text-[13.5px] text-cream/50">
        {enquiries.length} enquiries from the contact, corporate and logistics forms — newest first.
      </p>

      <div className="mt-8 space-y-4">
        {enquiries.map((e) => (
          <div key={e.id} className="border border-cream/12 bg-charcoal p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="font-serif text-[17px]">
                  {e.subject || TYPE_LABELS[e.type] || e.type}
                  <span
                    className={`ml-3 align-middle font-sans text-[10px] font-semibold uppercase tracking-[0.18em] ${
                      e.status === "new" ? "text-brown" : "text-cream/40"
                    }`}
                  >
                    {e.status}
                  </span>
                </p>
                <p className="mt-1.5 text-[12.5px] text-cream/55">
                  {e.name}
                  {e.company ? ` (${e.company})` : ""} · {e.email}
                  {e.phone ? ` · ${e.phone}` : ""} · {formatDateTime(e.created_at)}
                </p>
                {e.meta && (
                  <p className="mt-1 text-[12px] text-cream/40">
                    {Object.entries(JSON.parse(e.meta) as Record<string, string>)
                      .filter(([, v]) => v)
                      .map(([k, v]) => `${k}: ${v}`)
                      .join(" · ")}
                  </p>
                )}
              </div>
              <form action={markEnquiryAction}>
                <input type="hidden" name="id" value={e.id} />
                <input type="hidden" name="status" value={e.status === "new" ? "handled" : "new"} />
                <button className="border border-cream/25 px-4 py-2 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-cream/70 transition-colors hover:border-brown hover:text-brown">
                  {e.status === "new" ? "Mark Handled" : "Re-open"}
                </button>
              </form>
            </div>
            <p className="mt-4 whitespace-pre-line border-t border-cream/10 pt-4 text-[13.5px] leading-relaxed text-cream/75">
              {e.message}
            </p>
          </div>
        ))}
        {enquiries.length === 0 && (
          <p className="border border-cream/12 bg-charcoal p-8 text-center text-[14px] text-cream/50">
            No enquiries yet — they will appear here the moment a form is submitted.
          </p>
        )}
      </div>
    </div>
  );
}
