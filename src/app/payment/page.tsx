import { PaymentActions } from "@/components/PaymentActions";

export default function PaymentPage({ searchParams }: { searchParams: { bookingId?: string } }) {
  return (
    <main className="shell max-w-xl py-10">
      <div className="mb-5">
        <h1 className="text-3xl font-bold">Thanh toan</h1>
        <p className="text-muted-foreground">MVP mo phong callback tu cong thanh toan va cap nhat booking thanh confirmed/paid.</p>
      </div>
      {searchParams.bookingId ? <PaymentActions bookingId={searchParams.bookingId} /> : <div className="card p-6">Thieu bookingId.</div>}
    </main>
  );
}
