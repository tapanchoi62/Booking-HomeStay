import { NextResponse } from "next/server";
import { db } from "@/lib/data";
import { Room } from "@/lib/types";

export async function GET() {
  return NextResponse.json({ rooms: db.rooms });
}

export async function POST(request: Request) {
  const body = await request.json();
  const room: Room = {
    id: body.id || body.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
    name: body.name,
    description: body.description,
    pricePerNight: Number(body.pricePerNight),
    maxGuests: Number(body.maxGuests),
    status: body.status ?? "active",
    createdAt: new Date().toISOString(),
    images: body.images ?? [],
    amenities: body.amenities ?? []
  };
  db.rooms.unshift(room);
  return NextResponse.json({ room }, { status: 201 });
}
