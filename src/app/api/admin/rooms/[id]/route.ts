import { NextResponse } from "next/server";
import { db } from "@/lib/data";

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  const room = db.rooms.find((item) => item.id === params.id);
  if (!room) return NextResponse.json({ message: "Room not found" }, { status: 404 });
  const body = await request.json();
  Object.assign(room, {
    name: body.name ?? room.name,
    description: body.description ?? room.description,
    pricePerNight: body.pricePerNight ? Number(body.pricePerNight) : room.pricePerNight,
    maxGuests: body.maxGuests ? Number(body.maxGuests) : room.maxGuests,
    status: body.status ?? room.status,
    images: body.images ?? room.images,
    amenities: body.amenities ?? room.amenities
  });
  return NextResponse.json({ room });
}

export async function DELETE(_: Request, { params }: { params: { id: string } }) {
  const index = db.rooms.findIndex((item) => item.id === params.id);
  if (index === -1) return NextResponse.json({ message: "Room not found" }, { status: 404 });
  const [room] = db.rooms.splice(index, 1);
  return NextResponse.json({ room });
}
