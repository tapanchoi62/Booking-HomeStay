import { NextResponse } from "next/server";
import { createPayment } from "@/lib/data";
import { PaymentProvider } from "@/lib/types";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const result = createPayment({
      bookingId: body.bookingId,
      provider: (body.provider ?? "vnpay") as PaymentProvider
    });
    return NextResponse.json(result, { status: 201 });
  } catch (error) {
    return NextResponse.json({ message: error instanceof Error ? error.message : "Cannot create payment" }, { status: 400 });
  }
}
