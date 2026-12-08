import { NextResponse, type NextRequest } from "next/server";
import { verifyPayment } from "@/lib/payments";

/**
 * Flutterwave payment callback — verified server-side against Flutterwave's
 * verify_by_reference API before anything is marked paid.
 */
export async function GET(request: NextRequest) {
  const reference = request.nextUrl.searchParams.get("tx_ref");
  if (!reference) {
    return NextResponse.redirect(new URL("/checkout?error=missing_reference", request.nextUrl.origin));
  }

  try {
    const result = await verifyPayment("flutterwave", reference);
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
