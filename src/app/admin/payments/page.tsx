import { db } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";

export default function AdminPaymentsPage() {
  return (
    <main className="shell space-y-6 py-8">
      <div>
        <h1 className="text-3xl font-bold">Theo doi thanh toan</h1>
        <p className="text-muted-foreground">Danh sach giao dich tu MoMo, VNPay, ZaloPay hoac Stripe.</p>
      </div>
      <div className="grid gap-4">
        {db.payments.map((payment) => {
          const booking = db.bookings.find((item) => item.id === payment.bookingId);
          const room = booking ? db.rooms.find((item) => item.id === booking.roomId) : null;
          return (
            <article key={payment.id} className="card grid gap-3 p-5 md:grid-cols-[1fr_auto] md:items-center">
              <div>
                <h2 className="font-bold">{payment.transactionId}</h2>
                <p className="text-sm text-muted-foreground">
                  {payment.provider.toUpperCase()} - {room?.name} - booking {payment.bookingId}
                </p>
                <p className="mt-2 text-xs text-muted-foreground">Paid at: {payment.paidAt ?? "Chua thanh toan"}</p>
              </div>
              <div className="md:text-right">
                <p className="font-bold text-primary">{formatCurrency(payment.amount)}</p>
                <span className="status-pill mt-2 bg-teal-50 text-primary">{payment.status}</span>
              </div>
            </article>
          );
        })}
      </div>
    </main>
  );
}
