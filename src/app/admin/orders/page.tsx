import { getAllOrders } from "@/lib/queries";
import { advanceOrderStatusAction } from "@/lib/admin-actions";
import { ORDER_STEPS, formatNaira, formatDateTime, statusLabel } from "@/lib/format";
import OrderPipelineControl from "@/components/admin/order-pipeline-control";

export default async function AdminOrdersPage() {
  const orders = getAllOrders(200);

  return (
    <div className="text-cream">
      <h1 className="font-serif text-[28px]">Orders</h1>
      <p className="mt-2 text-[13.5px] text-cream/50">
        {orders.length} orders. Moving an order forward records a timestamped event that the
        customer sees on the tracking page — the pipeline cannot go backwards.
      </p>

      <div className="mt-8 space-y-4">
        {orders.map((o) => {
          const idx = ORDER_STEPS.findIndex((s) => s.key === o.status);
          const next = idx >= 0 && idx < ORDER_STEPS.length - 1 ? ORDER_STEPS[idx + 1] : null;
          return (
            <div key={o.id} className="border border-cream/12 bg-charcoal p-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="font-serif text-[18px]">
                    {o.order_number}
                    <span className="ml-3 align-middle font-sans text-[10.5px] uppercase tracking-[0.18em] text-brown">
                      {statusLabel(o.status)}
                    </span>
                    <span className="ml-2 align-middle font-sans text-[10.5px] uppercase tracking-[0.18em] text-cream/40">
                      · {o.payment_method.replace(/_/g, " ")} · {o.payment_status.replace(/_/g, " ")}
                    </span>
                  </p>
                  <p className="mt-1.5 text-[12.5px] text-cream/55">
                    {o.customer_name} · {o.phone} · {o.address}, {o.city} ·{" "}
                    {formatDateTime(o.created_at)}
                  </p>
                  <p className="mt-1 text-[12.5px] text-cream/40">
                    {o.delivery_type === "pickup" ? "Pickup" : "Delivery"}
                    {o.instructions ? ` · “${o.instructions}”` : ""}
                  </p>
                </div>
                <p className="font-serif text-[20px] text-brown">{formatNaira(o.total)}</p>
              </div>
              {o.status !== "delivered" && next && (
                <OrderPipelineControl orderId={o.id} nextStatus={next.key} nextLabel={next.label} />
              )}
            </div>
          );
        })}
        {orders.length === 0 && (
          <p className="border border-cream/12 bg-charcoal p-8 text-center text-[14px] text-cream/50">
            No orders yet.
          </p>
        )}
      </div>
    </div>
  );
}
