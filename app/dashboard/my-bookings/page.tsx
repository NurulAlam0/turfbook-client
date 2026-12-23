"use client";
import { useCallback, useEffect, useState } from "react";
import { api, Booking } from "@/lib/api";
import { Loading, ErrorBox, RequireAuth } from "@/components/ui";
import BookingTable from "@/components/BookingTable";

function MyBookings() {
  const [bookings, setBookings] = useState<Booking[] | null>(null);
  const [error, setError] = useState("");
  const load = useCallback(() => {
    api("/bookings/mine").then((d: any) => setBookings(d.bookings)).catch((e) => setError(e.message));
  }, []);
  useEffect(load, [load]);

  async function act(fn: () => Promise<any>) {
    try { await fn(); load(); } catch (e: any) { setError(e.message); }
  }
  if (!bookings) return error ? <ErrorBox text={error} /> : <Loading />;
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">My bookings</h1>
      {error && <ErrorBox text={error} />}
      <BookingTable bookings={bookings} renderActions={(b) => (<>
        {b.status === "Pending" && (
          <button className="btn-ghost" onClick={() => act(async () => {
            const { url } = await api<any>("/payments/checkout", { method: "POST", body: JSON.stringify({ bookingId: b._id }) });
            window.location.href = url;
          })}>Pay now</button>
        )}
        {["Pending", "Paid"].includes(b.status) && (
          <button className="btn-ghost" onClick={() => act(() =>
            api(`/bookings/${b._id}/status`, { method: "PATCH", body: JSON.stringify({ status: "Cancelled" }) }))}>Cancel</button>
        )}
        {["Pending", "Cancelled"].includes(b.status) && (
          <button className="btn-ghost text-red-600" onClick={() => act(() =>
            api(`/bookings/${b._id}`, { method: "DELETE" }))}>Delete</button>
        )}
      </>)} />
    </div>
  );
}
export default function Page() { return <RequireAuth><MyBookings /></RequireAuth>; }
