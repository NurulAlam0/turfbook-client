"use client";
// LOCAL DEV ONLY mock checkout. Shown only when the server has no Stripe
// key. On the live site Stripe Checkout replaces this page.
import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { api } from "@/lib/api";
import { ErrorBox, RequireAuth } from "@/components/ui";

function MockCheckout() {
  const params = useSearchParams();
  const bookingId = params.get("bookingId");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const router = useRouter();

  async function confirm() {
    setBusy(true);
    try {
      await api("/payments/mock-confirm", { method: "POST", body: JSON.stringify({ bookingId }) });
      router.push("/dashboard/my-bookings");
    } catch (e: any) { setError(e.message); setBusy(false); }
  }
  return (
    <div className="max-w-md mx-auto bg-white border rounded-3xl p-6 text-center">
      <h1 className="text-xl font-bold">Sandbox payment (local mock)</h1>
      <p className="text-sm text-slate-500 mt-2">
        Stripe keys are not set on this server, so this page simulates the
        sandbox checkout for local testing. No real money moves.
      </p>
      {error && <ErrorBox text={error} />}
      <button className="btn w-full mt-4" disabled={busy || !bookingId} onClick={confirm}>
        {busy ? "Confirming..." : "Confirm mock payment"}
      </button>
    </div>
  );
}
export default function Page() {
  return <RequireAuth><Suspense><MockCheckout /></Suspense></RequireAuth>;
}
