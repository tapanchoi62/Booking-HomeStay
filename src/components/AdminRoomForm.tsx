"use client";

import { FormEvent, useState } from "react";

export function AdminRoomForm() {
  const [message, setMessage] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/admin/rooms", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: form.get("name"),
        description: form.get("description"),
        pricePerNight: form.get("pricePerNight"),
        maxGuests: form.get("maxGuests"),
        images: [form.get("imageUrl")],
        amenities: String(form.get("amenities") ?? "")
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean)
      })
    });
    setMessage(response.ok ? "Da them phong. Tai lai trang de xem danh sach moi." : "Khong the them phong.");
    event.currentTarget.reset();
  }

  return (
    <form onSubmit={submit} className="card grid gap-3 p-5">
      <h2 className="text-lg font-bold">Them phong</h2>
      <input className="field" name="name" placeholder="Ten phong" required />
      <textarea className="field h-24 py-3" name="description" placeholder="Mo ta" required />
      <div className="grid gap-3 sm:grid-cols-2">
        <input className="field" name="pricePerNight" type="number" min={0} placeholder="Gia moi dem" required />
        <input className="field" name="maxGuests" type="number" min={1} placeholder="So khach toi da" required />
      </div>
      <input className="field" name="imageUrl" placeholder="URL anh" required />
      <input className="field" name="amenities" placeholder="Tien nghi, cach nhau bang dau phay" />
      {message ? <p className="text-sm text-primary">{message}</p> : null}
      <button className="btn-primary" type="submit">
        Luu phong
      </button>
    </form>
  );
}
