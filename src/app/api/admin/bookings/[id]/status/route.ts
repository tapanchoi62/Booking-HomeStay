import { NextResponse } from "next/server";
import { updateBookingStatus } from "@/lib/data";
import { BookingStatus } from "@/lib/types";

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  try {
    const body = await request.json();
    const booking = updateBookingStatus(params.id, body.status as BookingStatus);
    return NextResponse.json({ booking });
  } catch (error) {
    return NextResponse.json({ message: error instanceof Error ? error.message : "Cannot update booking" }, { status: 400 });
  }
}
