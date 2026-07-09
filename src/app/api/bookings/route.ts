import { NextResponse } from "next/server";
import { createBooking } from "@/lib/data";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const booking = createBooking({
      roomId: body.roomId,
      checkIn: body.checkIn,
      checkOut: body.checkOut,
      guests: Number(body.guests),
      userId: body.userId
    });

    return NextResponse.json({ booking }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ message: error instanceof Error ? error.message : "Cannot create booking" }, { status: 400 });
  }
}
