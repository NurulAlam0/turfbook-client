"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { api, taka } from "@/lib/api";
import { Loading, ErrorBox, StatCard, RequireAuth } from "@/components/ui";

function OwnerOverview() {
  const [stats, setStats] = useState<any>(null);
  const [error, setError] = useState("");
  useEffect(() => {
    api("/dashboard/owner").then((d: any) => setStats(d.stats)).catch((e) => setError(e.message));
  }, []);
  if (error) return <ErrorBox text={error} />;
  if (!stats) return <Loading />;
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Owner overview</h1>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="My turfs" value={stats.turfs} />
        <StatCard label="Total bookings" value={stats.bookings} />
        <StatCard label="Waiting approval" value={stats.pendingApproval} />
        <StatCard label="Revenue (paid)" value={taka(stats.revenue)} />
      </div>
      <div className="flex gap-3 mt-6">
        <Link href="/dashboard/my-turfs" className="btn">Manage turfs</Link>
        <Link href="/dashboard/owner-bookings" className="btn-ghost">Booking requests</Link>
      </div>
    </div>
  );
}
export default function Page() { return <RequireAuth roles={["owner", "admin"]}><OwnerOverview /></RequireAuth>; }
