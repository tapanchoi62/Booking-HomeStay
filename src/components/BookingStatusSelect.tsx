"use client";

import { useState } from "react";
import { BookingStatus } from "@/lib/types";

export function BookingStatusSelect({ bookingId, value }: { bookingId: string; value: BookingStatus }) {
  const [status, setStatus] = useState(value);

  async function update(nextStatus: BookingStatus) {
    setStatus(nextStatus);
    await fetch(`/api/admin/bookings/${bookingId}/status`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: nextStatus })
    });
  }

  return (
    <select className="field h-9" value={status} onChange={(event) => update(event.target.value as BookingStatus)}>
      <option value="pending">pending</option>
      <option value="confirmed">confirmed</option>
      <option value="cancelled">cancelled</option>
      <option value="completed">completed</option>
    </select>
  );
}
