import Razorpay from "razorpay";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { amount } = await request.json();
    const keyId = process.env.RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;

    if (!keyId || !keySecret) {
      return NextResponse.json(
        { error: "Razorpay is not configured" },
        { status: 503 },
      );
    }
    if (![300, 500, 600].includes(Number(amount))) {
      return NextResponse.json({ error: "Invalid consultation fee" }, { status: 400 });
    }

    const razorpay = new Razorpay({ key_id: keyId, key_secret: keySecret });
    const order = await razorpay.orders.create({
      amount: Number(amount) * 100,
      currency: "INR",
      receipt: `vk_${Date.now()}`,
    });
    return NextResponse.json({ ...order, key_id: keyId });
  } catch (error) {
    console.error("Razorpay order error:", error);
    return NextResponse.json({ error: "Unable to create payment order" }, { status: 500 });
  }
}
