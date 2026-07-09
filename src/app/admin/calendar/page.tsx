import { db } from "@/lib/data";

function nextDays(count: number) {
  const days: string[] = [];
  const start = new Date();
  for (let index = 0; index < count; index += 1) {
    const day = new Date(start);
    day.setDate(start.getDate() + index);
    days.push(day.toISOString().slice(0, 10));
  }
  return days;
}

export default function AdminCalendarPage() {
  const days = nextDays(14);

  return (
    <main className="shell space-y-6 py-8">
      <div>
        <h1 className="text-3xl font-bold">Lich phong</h1>
        <p className="text-muted-foreground">Trang thai trong/ban theo 14 ngay toi.</p>
      </div>
      <div className="overflow-auto rounded-lg border bg-white shadow-soft">
        <table className="min-w-[920px] text-sm">
          <thead className="bg-muted text-xs uppercase text-muted-foreground">
            <tr>
              <th className="sticky left-0 bg-muted px-4 py-3 text-left">Phong</th>
              {days.map((day) => (
                <th key={day} className="px-3 py-3 text-center">{day.slice(5)}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {db.rooms.map((room) => (
              <tr key={room.id} className="border-t">
                <td className="sticky left-0 bg-white px-4 py-3 font-semibold">{room.name}</td>
                {days.map((day) => {
                  const busy = db.bookings.some((booking) => booking.roomId === room.id && ["pending", "confirmed"].includes(booking.status) && booking.checkIn <= day && booking.checkOut > day);
                  return (
                    <td key={day} className="px-2 py-3 text-center">
                      <span className={busy ? "status-pill bg-amber-100 text-amber-800" : "status-pill bg-teal-50 text-primary"}>{busy ? "Ban" : "Trong"}</span>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
