import { NextRequest, NextResponse } from "next/server";
import { getActiveRooms } from "@/lib/data";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const checkIn = searchParams.get("checkIn") ?? undefined;
  const checkOut = searchParams.get("checkOut") ?? undefined;
  const guestsParam = searchParams.get("guests");
  const guests = guestsParam ? Number(guestsParam) : undefined;

  return NextResponse.json({
    rooms: getActiveRooms({ checkIn, checkOut, guests })
  });
}
