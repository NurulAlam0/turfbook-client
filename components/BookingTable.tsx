"use client";
// Shared booking list used by player / owner / admin pages.
// `actions` decides which buttons each role sees; the server re-checks
// every action anyway.
import { Booking, taka, hourLabel } from "@/lib/api";
import { Empty, StatusBadge } from "./ui";

export default function BookingTable({ bookings, showPlayer, renderActions }: {
  bookings: Booking[];
  showPlayer?: boolean;
  renderActions?: (b: Booking) => React.ReactNode;
}) {
  if (bookings.length === 0) return <Empty text="No bookings yet." />;
  return (
    <div className="overflow-x-auto bg-white border rounded-3xl">
      <table className="w-full text-sm min-w-[640px]">
        <thead><tr className="text-left border-b bg-slate-50">
          <th className="p-3">Turf</th>{showPlayer && <th className="p-3">Player</th>}
          <th className="p-3">Date & slot</th><th className="p-3">Amount</th>
          <th className="p-3">Status</th><th className="p-3">Payment</th><th className="p-3">Actions</th>
        </tr></thead>
        <tbody>
          {bookings.map((b) => (
            <tr key={b._id} className="border-b last:border-0">
              <td className="p-3 font-medium">{b.turf?.name || "—"}<span className="block text-xs text-slate-500">{b.turf?.area}</span></td>
              {showPlayer && <td className="p-3">{b.player?.name}<span className="block text-xs text-slate-500">{b.player?.email}</span></td>}
              <td className="p-3">{b.date}<span className="block text-xs text-slate-500">{hourLabel(b.slotStart)} – {hourLabel(b.slotEnd)}</span></td>
              <td className="p-3">{taka(b.totalPrice)}</td>
              <td className="p-3"><StatusBadge status={b.status} /></td>
              <td className="p-3"><StatusBadge status={b.paymentStatus} /></td>
              <td className="p-3"><div className="flex gap-2 flex-wrap">{renderActions?.(b)}</div></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
