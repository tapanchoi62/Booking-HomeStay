import { RoomCard } from "@/components/RoomCard";
import { SearchBox } from "@/components/SearchBox";
import { getActiveRooms } from "@/lib/data";

type Props = {
  searchParams: {
    checkIn?: string;
    checkOut?: string;
    guests?: string;
  };
};

export default function RoomsPage({ searchParams }: Props) {
  const rooms = getActiveRooms({
    checkIn: searchParams.checkIn,
    checkOut: searchParams.checkOut,
    guests: searchParams.guests ? Number(searchParams.guests) : undefined
  });

  return (
    <main className="shell space-y-6 py-8">
      <div>
        <h1 className="text-3xl font-bold">Danh sach phong</h1>
        <p className="text-muted-foreground">Loc phong theo ngay va suc chua de tranh tao booking trung lich.</p>
      </div>
      <SearchBox compact />
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {rooms.map((room) => (
          <RoomCard key={room.id} room={room} />
        ))}
      </div>
      {rooms.length === 0 ? <div className="card p-8 text-center text-muted-foreground">Khong co phong phu hop trong khoang ngay nay.</div> : null}
    </main>
  );
}
