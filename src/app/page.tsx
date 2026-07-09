import Link from "next/link";
import { RoomCard } from "@/components/RoomCard";
import { SearchBox } from "@/components/SearchBox";
import { getActiveRooms } from "@/lib/data";

export default function HomePage() {
  const rooms = getActiveRooms().slice(0, 3);

  return (
    <main>
      <section className="bg-white">
        <div className="shell grid gap-8 py-10 lg:grid-cols-[1fr_420px] lg:items-center">
          <div className="space-y-6">
            <div className="inline-flex rounded-full bg-teal-50 px-3 py-1 text-sm font-semibold text-primary">PWA dat phong homestay</div>
            <div className="space-y-4">
              <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">Tim phong trong, tao booking va thanh toan trong mot luong gon.</h1>
              <p className="max-w-2xl text-lg leading-8 text-muted-foreground">
                MVP gom search theo ngay, chi tiet phong, kiem tra lich trong, booking pending, payment callback va admin quan ly.
              </p>
            </div>
            <SearchBox />
          </div>
          <div className="relative min-h-[420px] overflow-hidden rounded-lg bg-[url('https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80')] bg-cover bg-center shadow-soft">
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 to-transparent p-6 text-white">
              <p className="text-sm uppercase tracking-wide text-white/70">Featured</p>
              <p className="mt-1 text-2xl font-bold">Riverside Suite</p>
            </div>
          </div>
        </div>
      </section>
      <section className="shell py-10">
        <div className="mb-5 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold">Phong noi bat</h2>
            <p className="text-muted-foreground">Danh sach co the loc theo check-in/check-out va so khach.</p>
          </div>
          <Link className="btn-secondary" href="/rooms">
            Tat ca phong
          </Link>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {rooms.map((room) => (
            <RoomCard key={room.id} room={room} />
          ))}
        </div>
      </section>
    </main>
  );
}
