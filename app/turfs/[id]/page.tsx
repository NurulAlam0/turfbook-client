"use client";
// Turf details + booking: pick date -> see booked hours -> pick a free
// slot -> create Pending booking -> go to checkout (Stripe or local mock).
import { use, useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { api, Turf, taka, hourLabel } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import { Loading, ErrorBox } from "@/components/ui";

const SLOTS = Array.from({ length: 17 }, (_, i) => i + 6); // 6 AM .. 10 PM

export default function TurfDetails({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [turf, setTurf] = useState<Turf | null>(null);
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [booked, setBooked] = useState<number[]>([]);
  const [slot, setSlot] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    api(`/turfs/${id}`).then((d: any) => setTurf(d.turf)).catch((e) => setError(e.message));
  }, [id]);

  useEffect(() => {
    setSlot(null);
    api(`/bookings/availability?turfId=${id}&date=${date}`)
      .then((d: any) => setBooked(d.bookedSlots)).catch(() => setBooked([]));
  }, [id, date]);

  async function bookAndPay() {
    if (!user) {
      // Private action: send to login, come back here after (?next=).
      router.push(`/login?next=${encodeURIComponent(`/turfs/${id}`)}`);
      return;
    }
    if (slot === null) return setError("Pick a time slot first");
    setBusy(true); setError("");
    try {
      const { booking } = await api<any>("/bookings", {
        method: "POST", body: JSON.stringify({ turfId: id, date, slotStart: slot }),
      });
      const { url } = await api<any>("/payments/checkout", {
        method: "POST", body: JSON.stringify({ bookingId: booking._id }),
      });
      window.location.href = url; // Stripe Checkout or local mock page
    } catch (e: any) { setError(e.message); setBusy(false); }
  }

  if (error && !turf) return <ErrorBox text={error} />;
  if (!turf) return <Loading text="Loading turf..." />;

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div>
        <div className="relative h-72 rounded-3xl overflow-hidden bg-emerald-100">
          {turf.imageUrl && <Image src={turf.imageUrl} alt={turf.name} fill className="object-cover" sizes="(max-width:768px) 100vw, 50vw" />}
        </div>
        <h1 className="text-3xl font-bold mt-4">{turf.name}</h1>
        <p className="text-slate-500">{turf.address} · {turf.surface} · ★ {turf.rating}</p>
        <p className="mt-3">{turf.description}</p>
        <p className="mt-3 text-xl font-bold text-emerald-700">{taka(turf.pricePerHour)} / hour</p>
      </div>

      <div className="bg-white border rounded-3xl p-5 shadow-sm h-fit">
        <h2 className="font-bold text-lg mb-3">Book a slot</h2>
        {error && <ErrorBox text={error} />}
        <label className="text-sm block mb-3">Date
          <input type="date" className="input mt-1" value={date}
            min={new Date().toISOString().slice(0, 10)}
            onChange={(e) => setDate(e.target.value)} />
        </label>
        <p className="text-sm mb-2">Available hours <span className="text-slate-400">(grey = already booked)</span></p>
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
          {SLOTS.map((h) => {
            const taken = booked.includes(h);
            return (
              <button key={h} disabled={taken} onClick={() => setSlot(h)}
                className={`px-2 py-2 rounded-lg text-sm border ${taken ? "bg-slate-100 text-slate-400 line-through" : slot === h ? "bg-emerald-700 text-white" : "hover:border-emerald-600"}`}>
                {hourLabel(h)}
              </button>
            );
          })}
        </div>
        {slot !== null && (
          <p className="mt-4 text-sm bg-emerald-50 rounded-xl p-3">
            {date}, {hourLabel(slot)} – {hourLabel(slot + 1)} · Total <b>{taka(turf.pricePerHour)}</b>
          </p>
        )}
        <button className="btn w-full mt-4" disabled={busy} onClick={bookAndPay}>
          {busy ? "Please wait..." : user ? "Book & pay online" : "Login to book"}
        </button>
      </div>
    </div>
  );
}
