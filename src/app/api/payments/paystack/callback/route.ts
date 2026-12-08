import { NextResponse, type NextRequest } from "next/server";
import { verifyPayment } from "@/lib/payments";

/**
 * Paystack payment callback — the payment is verified SERVER-SIDE against
 * Paystack's API before the order is marked paid. No client trust involved.
 */
export async function GET(request: NextRequest) {
  const reference = request.nextUrl.searchParams.get("reference") ?? request.nextUrl.searchParams.get("trxref");
  if (!reference) {
    return NextResponse.redirect(new URL("/checkout?error=missing_reference", request.nextUrl.origin));
  }

  try {
    const result = await verifyPayment("paystack", reference);
    if (result.verified && result.orderId) {
      return NextResponse.redirect(new URL(`/order-confirmation/${result.orderId}?paid=1`, request.nextUrl.origin));
    }
    return NextResponse.redirect(
      new URL(`/checkout?error=${encodeURIComponent(result.reason ?? "payment_not_verified")}`, request.nextUrl.origin)
    );
  } catch {
    return NextResponse.redirect(new URL("/checkout?error=verification_error", request.nextUrl.origin));
  }
}
