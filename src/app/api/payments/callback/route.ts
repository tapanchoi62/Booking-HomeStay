import { NextResponse } from "next/server";
import { markPaymentPaid } from "@/lib/data";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const result = markPaymentPaid(body.bookingId, body.transactionId);
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json({ message: error instanceof Error ? error.message : "Cannot update payment" }, { status: 400 });
  }
}
