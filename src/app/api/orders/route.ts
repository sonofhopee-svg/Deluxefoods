import { NextResponse, type NextRequest } from "next/server";
import { createOrder } from "@/lib/orders";
import { getSessionUser } from "@/lib/auth";

/**
 * Order placement — server-side validation and price authority.
 * The client cart is used for UX only; every price is recomputed here from
 * the database, stock is checked and decremented atomically.
 */
export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request body." }, { status: 400 });
  }

  const user = await getSessionUser();
  const result = await createOrder(body, user?.id ?? null);

  if (!result.ok) {
    return NextResponse.json({ ok: false, error: result.error }, { status: 400 });
  }

  return NextResponse.json({
    ok: true,
    orderId: result.orderId,
    orderNumber: result.orderNumber,
    paymentUrl: result.paymentUrl,
    paymentConfigured: result.paymentConfigured,
  });
}
