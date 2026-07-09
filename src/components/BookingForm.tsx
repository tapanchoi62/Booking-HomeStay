"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { FormEvent, useMemo, useState } from "react";
import { Room } from "@/lib/types";
import { formatCurrency, nightsBetween, todayIso } from "@/lib/utils";

export function BookingForm({ room }: { room: Room }) {
  const router = useRouter();
  const params = useSearchParams();
  const [checkIn, setCheckIn] = useState(params.get("checkIn") ?? todayIso());
  const [checkOut, setCheckOut] = useState(params.get("checkOut") ?? "");
  const [guests, setGuests] = useState(Number(params.get("guests") ?? 2));
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const nights = useMemo(() => nightsBetween(checkIn, checkOut), [checkIn, checkOut]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setMessage("");
    const response = await fetch("/api/bookings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ roomId: room.id, checkIn, checkOut, guests })
    });
    const data = await response.json();
    setLoading(false);
    if (!response.ok) {
      setMessage(data.message === "ROOM_NOT_AVAILABLE" ? "Phong khong con trong trong khoang ngay nay." : data.message);
      return;
    }
    router.push(`/booking?bookingId=${data.booking.id}`);
  }

  return (
    <form onSubmit={submit} className="card space-y-4 p-5">
      <div>
        <h2 className="text-xl font-bold">Dat phong</h2>
        <p className="text-sm text-muted-foreground">Gia tam tinh cap nhat theo so dem ban chon.</p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="grid gap-1 text-sm font-medium">
          Check-in
          <input className="field" type="date" value={checkIn} onChange={(event) => setCheckIn(event.target.value)} required />
        </label>
        <label className="grid gap-1 text-sm font-medium">
          Check-out
          <input className="field" type="date" value={checkOut} onChange={(event) => setCheckOut(event.target.value)} required />
        </label>
      </div>
      <label className="grid gap-1 text-sm font-medium">
        So khach
        <input className="field" type="number" min={1} max={room.maxGuests} value={guests} onChange={(event) => setGuests(Number(event.target.value))} required />
      </label>
      <div className="rounded-md bg-muted p-3 text-sm">
        <div className="flex justify-between">
          <span>{nights} dem</span>
          <strong>{formatCurrency(nights * room.pricePerNight)}</strong>
        </div>
      </div>
      {message ? <p className="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700">{message}</p> : null}
      <button className="btn-primary w-full" disabled={loading || nights < 1} type="submit">
        {loading ? "Dang kiem tra..." : "Tao booking pending"}
      </button>
    </form>
  );
}
