import { NextResponse, type NextRequest } from "next/server";
import { getOrderByNumber } from "@/lib/queries";

/**
 * Public order tracking — reads real order records from the database.
 * No simulated statuses: what is shown is exactly what has been recorded.
 */
export async function GET(request: NextRequest) {
  const number = request.nextUrl.searchParams.get("number")?.trim() ?? "";
  if (!number || !/^DF-[A-Z0-9]{5,12}$/i.test(number)) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid order number (it starts with DF-, e.g. DF-102348)." },
      { status: 400 }
    );
  }

  const order = getOrderByNumber(number);
  if (!order) {
    return NextResponse.json({ ok: false, error: "not_found" }, { status: 404 });
  }

  // Public view: no raw contact details beyond what the customer themselves entered.
  return NextResponse.json({
    ok: true,
    order: {
      order_number: order.order_number,
      customer_name: order.customer_name,
      status: order.status,
      payment_method: order.payment_method,
      payment_status: order.payment_status,
      delivery_type: order.delivery_type,
      address: order.address,
      city: order.city,
      subtotal: order.subtotal,
      delivery_fee: order.delivery_fee,
      total: order.total,
      created_at: order.created_at,
      items: (order.items ?? []).map((i) => ({
        product_name: i.product_name,
        unit_price: i.unit_price,
        quantity: i.quantity,
        line_total: i.line_total,
      })),
      events: (order.events ?? []).map((e) => ({
        status: e.status,
        note: e.note,
        created_at: e.created_at,
      })),
    },
  });
}
