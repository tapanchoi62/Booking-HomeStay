import Image from "next/image";
import { notFound } from "next/navigation";
import { BookingForm } from "@/components/BookingForm";
import { getRoom } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";

export default function RoomDetailPage({ params }: { params: { id: string } }) {
  const room = getRoom(params.id);
  if (!room) notFound();

  return (
    <main className="shell grid gap-8 py-8 lg:grid-cols-[1fr_380px]">
      <section className="space-y-6">
        <div>
          <p className="text-sm font-semibold text-primary">Toi da {room.maxGuests} khach</p>
          <h1 className="mt-1 text-3xl font-bold">{room.name}</h1>
          <p className="mt-2 text-lg text-muted-foreground">{room.description}</p>
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          {room.images.map((image, index) => (
            <div key={image} className={index === 0 ? "relative aspect-[16/10] overflow-hidden rounded-lg bg-muted md:col-span-2" : "relative aspect-[16/10] overflow-hidden rounded-lg bg-muted"}>
              <Image src={image} alt={`${room.name} ${index + 1}`} fill className="object-cover" sizes="(max-width: 768px) 100vw, 60vw" priority={index === 0} />
            </div>
          ))}
        </div>
        <div className="card p-5">
          <h2 className="text-xl font-bold">Tien nghi</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {room.amenities.map((amenity) => (
              <span key={amenity} className="status-pill bg-teal-50 text-primary">
                {amenity}
              </span>
            ))}
          </div>
        </div>
      </section>
      <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
        <div className="card p-5">
          <p className="text-sm text-muted-foreground">Gia moi dem</p>
          <p className="text-2xl font-bold text-primary">{formatCurrency(room.pricePerNight)}</p>
        </div>
        <BookingForm room={room} />
      </aside>
    </main>
  );
}
