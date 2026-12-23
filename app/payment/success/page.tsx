"use client";
// Stripe redirects here after checkout. We do NOT trust this page:
// we ask our server to verify the session with Stripe before the
// booking is marked Paid.
import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { api } from "@/lib/api";
import { Loading, ErrorBox, RequireAuth } from "@/components/ui";

function Success() {
  const params = useSearchParams();
  const sessionId = params.get("session_id");
  const [state, setState] = useState<"checking" | "paid" | "error">("checking");
  const [error, setError] = useState("");
  useEffect(() => {
    if (!sessionId) { setState("error"); setError("Missing session id"); return; }
    api("/payments/verify", { method: "POST", body: JSON.stringify({ sessionId }) })
      .then(() => setState("paid"))
      .catch((e) => { setState("error"); setError(e.message); });
  }, [sessionId]);
  if (state === "checking") return <Loading text="Verifying payment with Stripe..." />;
  if (state === "error") return <div className="max-w-md mx-auto"><ErrorBox text={error} /></div>;
  return (
    <div className="max-w-md mx-auto bg-white border rounded-3xl p-6 text-center">
      <h1 className="text-2xl font-bold text-emerald-700">Payment successful 🎉</h1>
      <p className="text-sm text-slate-500 mt-2">Your booking is Paid. The turf owner will approve it next.</p>
      <Link href="/dashboard/my-bookings" className="btn inline-block mt-4">See my bookings</Link>
    </div>
  );
}
export default function Page() {
  return <RequireAuth><Suspense><Success /></Suspense></RequireAuth>;
}
