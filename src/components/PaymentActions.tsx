"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function PaymentActions({ bookingId }: { bookingId: string }) {
  const router = useRouter();
  const [provider, setProvider] = useState("vnpay");
  const [loading, setLoading] = useState(false);

  async function pay() {
    setLoading(true);
    await fetch("/api/payments/create", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ bookingId, provider })
    });
    await fetch("/api/payments/callback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ bookingId, transactionId: `${provider.toUpperCase()}-DEMO` })
    });
    setLoading(false);
    router.push("/my-bookings");
    router.refresh();
  }

  return (
    <div className="card space-y-4 p-5">
      <label className="grid gap-1 text-sm font-medium">
        Cong thanh toan
        <select className="field" value={provider} onChange={(event) => setProvider(event.target.value)}>
          <option value="momo">MoMo</option>
          <option value="vnpay">VNPay</option>
          <option value="zalopay">ZaloPay</option>
          <option value="stripe">Stripe</option>
        </select>
      </label>
      <button className="btn-primary w-full" onClick={pay} disabled={loading}>
        {loading ? "Dang xu ly..." : "Thanh toan demo"}
      </button>
    </div>
  );
}
