import Image from "next/image";
import Link from "next/link";
import { Room } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";

export function RoomCard({ room }: { room: Room }) {
  return (
    <article className="card overflow-hidden">
      <div className="relative aspect-[4/3] bg-muted">
        <Image src={room.images[0]} alt={room.name} fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
      </div>
      <div className="space-y-4 p-4">
        <div>
          <h3 className="text-lg font-bold">{room.name}</h3>
          <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{room.description}</p>
        </div>
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs text-muted-foreground">Moi dem</p>
            <p className="font-bold text-primary">{formatCurrency(room.pricePerNight)}</p>
          </div>
          <Link href={`/rooms/${room.id}`} className="btn-primary">
            Xem phong
          </Link>
        </div>
      </div>
    </article>
  );
}
