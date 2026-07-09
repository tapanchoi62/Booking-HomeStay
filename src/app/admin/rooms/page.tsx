import Image from "next/image";
import { AdminRoomForm } from "@/components/AdminRoomForm";
import { db } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";

export default function AdminRoomsPage() {
  return (
    <main className="shell grid gap-6 py-8 lg:grid-cols-[360px_1fr]">
      <AdminRoomForm />
      <section className="space-y-4">
        <div>
          <h1 className="text-3xl font-bold">Quan ly phong</h1>
          <p className="text-muted-foreground">Them, sua API, xoa API va theo doi trang thai active/inactive.</p>
        </div>
        <div className="grid gap-4">
          {db.rooms.map((room) => (
            <article key={room.id} className="card grid gap-4 p-4 md:grid-cols-[160px_1fr_auto]">
              <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-muted">
                <Image src={room.images[0]} alt={room.name} fill className="object-cover" sizes="160px" />
              </div>
              <div>
                <h2 className="font-bold">{room.name}</h2>
                <p className="mt-1 text-sm text-muted-foreground">{room.description}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <span className="status-pill bg-teal-50 text-primary">{room.status}</span>
                  <span className="status-pill bg-slate-100 text-slate-700">{room.maxGuests} khach</span>
                </div>
              </div>
              <div className="font-bold text-primary md:text-right">{formatCurrency(room.pricePerNight)}</div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
