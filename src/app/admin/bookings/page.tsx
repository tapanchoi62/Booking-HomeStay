import { BookingStatusSelect } from "@/components/BookingStatusSelect";
import { db } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";

export default function AdminBookingsPage() {
  return (
    <main className="shell space-y-6 py-8">
      <div>
        <h1 className="text-3xl font-bold">Quan ly booking</h1>
        <p className="text-muted-foreground">Xac nhan, huy, danh dau hoan tat va xem payment_status.</p>
      </div>
      <div className="overflow-hidden rounded-lg border bg-white shadow-soft">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="bg-muted text-xs uppercase text-muted-foreground">
            <tr>
              <th className="px-4 py-3">Booking</th>
              <th className="px-4 py-3">Phong</th>
              <th className="px-4 py-3">Ngay</th>
              <th className="px-4 py-3">Thanh toan</th>
              <th className="px-4 py-3">Trang thai</th>
            </tr>
          </thead>
          <tbody>
            {db.bookings.map((booking) => {
              const room = db.rooms.find((item) => item.id === booking.roomId);
              return (
                <tr key={booking.id} className="border-t">
                  <td className="px-4 py-3 font-medium">{booking.id}</td>
                  <td className="px-4 py-3">{room?.name}</td>
                  <td className="px-4 py-3">
                    {booking.checkIn} - {booking.checkOut}
                  </td>
                  <td className="px-4 py-3">
                    <div className="font-semibold">{formatCurrency(booking.totalAmount)}</div>
                    <div className="text-xs text-muted-foreground">{booking.paymentStatus}</div>
                  </td>
                  <td className="px-4 py-3">
                    <BookingStatusSelect bookingId={booking.id} value={booking.status} />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </main>
  );
}
