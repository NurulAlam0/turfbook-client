"use client";
import { useCallback, useEffect, useState } from "react";
import { api, Booking } from "@/lib/api";
import { Loading, ErrorBox, RequireAuth } from "@/components/ui";
import BookingTable from "@/components/BookingTable";

function AllBookings() {
  const [bookings, setBookings] = useState<Booking[] | null>(null);
  const [error, setError] = useState("");
  const load = useCallback(() => {
    api("/bookings").then((d: any) => setBookings(d.bookings)).catch((e) => setError(e.message));
  }, []);
  useEffect(load, [load]);
  if (!bookings) return error ? <ErrorBox text={error} /> : <Loading />;
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">All bookings</h1>
      {error && <ErrorBox text={error} />}
      <BookingTable bookings={bookings} showPlayer renderActions={(b) => (
        ["Pending", "Paid", "Approved"].includes(b.status) ? (
          <button className="btn-ghost text-red-600" onClick={async () => {
            try { await api(`/bookings/${b._id}/status`, { method: "PATCH", body: JSON.stringify({ status: "Cancelled" }) }); load(); }
            catch (e: any) { setError(e.message); }
          }}>Cancel</button>
        ) : null
      )} />
    </div>
  );
}
export default function Page() { return <RequireAuth roles={["admin"]}><AllBookings /></RequireAuth>; }
