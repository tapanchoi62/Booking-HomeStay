import { NextRequest, NextResponse } from "next/server";
import { findOverlappingBookings, getRoom } from "@/lib/data";

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  const checkIn = request.nextUrl.searchParams.get("checkIn");
  const checkOut = request.nextUrl.searchParams.get("checkOut");

  if (!checkIn || !checkOut) {
    return NextResponse.json({ message: "checkIn and checkOut are required" }, { status: 400 });
  }

  const room = getRoom(params.id);
  if (!room) {
    return NextResponse.json({ message: "Room not found" }, { status: 404 });
  }

  const conflicts = findOverlappingBookings(params.id, checkIn, checkOut);
  return NextResponse.json({
    available: conflicts.length === 0,
    conflicts
  });
}
