import { NextResponse } from "next/server";
import { db } from "@/lib/data";

export async function GET() {
  const bookings = db.bookings.map((booking) => ({
    ...booking,
    user: db.users.find((user) => user.id === booking.userId),
    room: db.rooms.find((room) => room.id === booking.roomId)
  }));

  return NextResponse.json({ bookings });
}
