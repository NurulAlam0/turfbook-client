"use client";
import { useCallback, useEffect, useState } from "react";
import { api, Booking } from "@/lib/api";
import { Loading, ErrorBox, RequireAuth } from "@/components/ui";
import BookingTable from "@/components/BookingTable";

function OwnerBookings() {
  const [bookings, setBookings] = useState<Booking[] | null>(null);
  const [error, setError] = useState("");
  const load = useCallback(() => {
    api("/bookings/owner").then((d: any) => setBookings(d.bookings)).catch((e) => setError(e.message));
  }, []);
  useEffect(load, [load]);

  async function setStatus(id: string, status: string) {
    try {
      await api(`/bookings/${id}/status`, { method: "PATCH", body: JSON.stringify({ status }) });
      load();
    } catch (e: any) { setError(e.message); }
  }
  if (!bookings) return error ? <ErrorBox text={error} /> : <Loading />;
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Booking requests for my turfs</h1>
      {error && <ErrorBox text={error} />}
      <BookingTable bookings={bookings} showPlayer renderActions={(b) => (<>
        {b.status === "Paid" && <button className="btn-ghost" onClick={() => setStatus(b._id, "Approved")}>Approve</button>}
        {b.status === "Approved" && <button className="btn-ghost" onClick={() => setStatus(b._id, "Completed")}>Mark completed</button>}
      </>)} />
    </div>
  );
}
export default function Page() { return <RequireAuth roles={["owner", "admin"]}><OwnerBookings /></RequireAuth>; }
