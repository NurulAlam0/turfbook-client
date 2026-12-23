"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { api, taka } from "@/lib/api";
import { Loading, ErrorBox, StatCard, RequireAuth } from "@/components/ui";

function PlayerOverview() {
  const [stats, setStats] = useState<any>(null);
  const [error, setError] = useState("");
  useEffect(() => {
    api("/dashboard/player").then((d: any) => setStats(d.stats)).catch((e) => setError(e.message));
  }, []);
  if (error) return <ErrorBox text={error} />;
  if (!stats) return <Loading />;
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Player overview</h1>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total bookings" value={stats.total} />
        <StatCard label="Paid bookings" value={stats.paid} />
        <StatCard label="Upcoming games" value={stats.upcoming} />
        <StatCard label="Total spent" value={taka(stats.totalSpent)} />
      </div>
      <Link href="/" className="btn inline-block mt-6">Book a new slot</Link>
    </div>
  );
}
export default function Page() { return <RequireAuth roles={["player", "admin"]}><PlayerOverview /></RequireAuth>; }
