import Link from "next/link";
import { PaymentActions } from "@/components/PaymentActions";
import { db } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";

export default function BookingPage({ searchParams }: { searchParams: { bookingId?: string } }) {
  const booking = db.bookings.find((item) => item.id === searchParams.bookingId);
  const room = booking ? db.rooms.find((item) => item.id === booking.roomId) : null;

  if (!booking || !room) {
    return (
      <main className="shell py-10">
        <div className="card p-8">Khong tim thay booking.</div>
      </main>
    );
  }

  return (
    <main className="shell grid gap-6 py-10 lg:grid-cols-[1fr_360px]">
      <section className="card space-y-4 p-6">
        <div>
          <p className="text-sm font-semibold text-primary">Booking pending</p>
          <h1 className="text-3xl font-bold">Xac nhan dat phong</h1>
        </div>
        <dl className="grid gap-4 sm:grid-cols-2">
          <div>
            <dt className="text-sm text-muted-foreground">Phong</dt>
            <dd className="font-semibold">{room.name}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted-foreground">Khach</dt>
            <dd className="font-semibold">{booking.guests}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted-foreground">Check-in</dt>
            <dd className="font-semibold">{booking.checkIn}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted-foreground">Check-out</dt>
            <dd className="font-semibold">{booking.checkOut}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted-foreground">Tong tien</dt>
            <dd className="font-semibold text-primary">{formatCurrency(booking.totalAmount)}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted-foreground">Trang thai</dt>
            <dd className="font-semibold">{booking.status} / {booking.paymentStatus}</dd>
          </div>
        </dl>
        <Link href={`/rooms/${room.id}`} className="btn-secondary">
          Xem lai phong
        </Link>
      </section>
      <PaymentActions bookingId={booking.id} />
    </main>
  );
}
