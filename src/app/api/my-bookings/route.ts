import { NextResponse } from "next/server";
import { db } from "@/lib/data";

export async function GET() {
  const bookings = db.bookings
    .filter((booking) => booking.userId === "u_demo")
    .map((booking) => ({
      ...booking,
      room: db.rooms.find((room) => room.id === booking.roomId)
    }));

  return NextResponse.json({ bookings });
}
