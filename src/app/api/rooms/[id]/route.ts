import { NextResponse } from "next/server";
import { getRoom } from "@/lib/data";

export async function GET(_: Request, { params }: { params: { id: string } }) {
  const room = getRoom(params.id);
  if (!room) {
    return NextResponse.json({ message: "Room not found" }, { status: 404 });
  }

  return NextResponse.json({ room });
}
