import Link from "next/link";
import { db } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";

export default function MyBookingsPage() {
  const bookings = db.bookings.filter((booking) => booking.userId === "u_demo");

  return (
    <main className="shell space-y-6 py-8">
      <div>
        <h1 className="text-3xl font-bold">Booking cua toi</h1>
        <p className="text-muted-foreground">Lich su dat phong cua user demo.</p>
      </div>
      <div className="grid gap-4">
        {bookings.map((booking) => {
          const room = db.rooms.find((item) => item.id === booking.roomId);
          return (
            <article key={booking.id} className="card grid gap-4 p-5 md:grid-cols-[1fr_auto] md:items-center">
              <div>
                <h2 className="text-lg font-bold">{room?.name}</h2>
                <p className="text-sm text-muted-foreground">
                  {booking.checkIn} den {booking.checkOut} - {booking.guests} khach
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <span className="status-pill bg-teal-50 text-primary">{booking.status}</span>
                  <span className="status-pill bg-amber-50 text-amber-800">{booking.paymentStatus}</span>
                </div>
              </div>
              <div className="text-left md:text-right">
                <p className="font-bold text-primary">{formatCurrency(booking.totalAmount)}</p>
                {booking.paymentStatus !== "paid" ? (
                  <Link className="btn-primary mt-3" href={`/payment?bookingId=${booking.id}`}>
                    Thanh toan
                  </Link>
                ) : null}
              </div>
            </article>
          );
        })}
      </div>
    </main>
  );
}
