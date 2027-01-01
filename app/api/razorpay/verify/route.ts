import { createHmac, timingSafeEqual } from "crypto";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, booking } =
      await request.json();
    const keySecret = process.env.RAZORPAY_KEY_SECRET;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return NextResponse.json({ error: "Missing payment details" }, { status: 400 });
    }
    if (!keySecret) {
      return NextResponse.json({ error: "Razorpay is not configured" }, { status: 503 });
    }
    if (![300, 500, 600].includes(Number(booking?.amount))) {
      return NextResponse.json({ error: "Invalid booking amount" }, { status: 400 });
    }

    const expected = createHmac("sha256", keySecret)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest();
    const received = Buffer.from(String(razorpay_signature), "hex");

    if (received.length !== expected.length || !timingSafeEqual(received, expected)) {
      return NextResponse.json({ error: "Invalid payment signature" }, { status: 400 });
    }

    return NextResponse.json({ verified: true });
  } catch (error) {
    console.error("Razorpay verification error:", error);
    return NextResponse.json({ error: "Unable to verify payment" }, { status: 500 });
  }
}
