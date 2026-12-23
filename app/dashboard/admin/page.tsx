"use client";
import { useEffect, useState } from "react";
import { api, taka } from "@/lib/api";
import { Loading, ErrorBox, StatCard, RequireAuth } from "@/components/ui";

function AdminOverview() {
  const [stats, setStats] = useState<any>(null);
  const [error, setError] = useState("");
  useEffect(() => {
    api("/admin/stats").then((d: any) => setStats(d.stats)).catch((e) => setError(e.message));
  }, []);
  if (error) return <ErrorBox text={error} />;
  if (!stats) return <Loading />;
  const byStatus: Record<string, number> = stats.bookingsByStatus || {};
  const max = Math.max(1, ...Object.values(byStatus));
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Admin overview</h1>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Users" value={stats.users} />
        <StatCard label="Turfs" value={stats.turfs} />
        <StatCard label="Bookings" value={stats.bookings} />
        <StatCard label="Revenue" value={taka(stats.totalRevenue)} />
      </div>
      <div className="bg-white border rounded-3xl p-5 mt-6">
        <h2 className="font-bold mb-3">Bookings by status</h2>
        {Object.keys(byStatus).length === 0 ? <p className="text-slate-500 text-sm">No bookings yet.</p> :
          Object.entries(byStatus).map(([status, count]) => (
            <div key={status} className="flex items-center gap-3 mb-2 text-sm">
              <span className="w-24">{status}</span>
              <div className="flex-1 bg-slate-100 rounded-full h-4">
                <div className="bg-emerald-600 h-4 rounded-full" style={{ width: `${(count / max) * 100}%` }} />
              </div>
              <span className="w-8 text-right font-medium">{count}</span>
            </div>
          ))}
      </div>
    </div>
  );
}
export default function Page() { return <RequireAuth roles={["admin"]}><AdminOverview /></RequireAuth>; }
