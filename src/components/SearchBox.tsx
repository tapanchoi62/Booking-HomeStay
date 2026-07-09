"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { todayIso } from "@/lib/utils";

export function SearchBox({ compact = false }: { compact?: boolean }) {
  const router = useRouter();
  const [checkIn, setCheckIn] = useState(todayIso());
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(2);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const params = new URLSearchParams();
    if (checkIn) params.set("checkIn", checkIn);
    if (checkOut) params.set("checkOut", checkOut);
    if (guests) params.set("guests", String(guests));
    router.push(`/rooms?${params.toString()}`);
  }

  return (
    <form onSubmit={onSubmit} className={compact ? "grid gap-3 md:grid-cols-[1fr_1fr_120px_auto]" : "grid gap-3 rounded-lg border bg-white p-4 shadow-soft md:grid-cols-[1fr_1fr_130px_auto]"}>
      <label className="grid gap-1 text-sm font-medium">
        Check-in
        <input className="field" type="date" value={checkIn} onChange={(event) => setCheckIn(event.target.value)} required />
      </label>
      <label className="grid gap-1 text-sm font-medium">
        Check-out
        <input className="field" type="date" value={checkOut} onChange={(event) => setCheckOut(event.target.value)} required />
      </label>
      <label className="grid gap-1 text-sm font-medium">
        Khach
        <input className="field" type="number" min={1} value={guests} onChange={(event) => setGuests(Number(event.target.value))} required />
      </label>
      <button className="btn-primary self-end" type="submit">
        Tim phong
      </button>
    </form>
  );
}
