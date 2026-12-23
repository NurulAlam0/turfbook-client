"use client";
import { useEffect, useState } from "react";
import { api, taka } from "@/lib/api";
import { Loading, Empty, ErrorBox, RequireAuth, StatusBadge } from "@/components/ui";

function AdminPayments() {
  const [payments, setPayments] = useState<any[] | null>(null);
  const [error, setError] = useState("");
  useEffect(() => {
    api("/payments").then((d: any) => setPayments(d.payments)).catch((e) => setError(e.message));
  }, []);
  if (!payments) return error ? <ErrorBox text={error} /> : <Loading />;
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">All payments</h1>
      {error && <ErrorBox text={error} />}
      {payments.length === 0 ? <Empty text="No payments yet." /> : (
        <div className="overflow-x-auto bg-white border rounded-3xl">
          <table className="w-full text-sm min-w-[640px]">
            <thead><tr className="text-left border-b bg-slate-50">
              <th className="p-3">Player</th><th className="p-3">Turf</th><th className="p-3">Amount</th>
              <th className="p-3">Provider</th><th className="p-3">Status</th><th className="p-3">Date</th>
            </tr></thead>
            <tbody>
              {payments.map((p) => (
                <tr key={p._id} className="border-b last:border-0">
                  <td className="p-3">{p.player?.name}<span className="block text-xs text-slate-500">{p.player?.email}</span></td>
                  <td className="p-3">{p.booking?.turf?.name || "—"}</td>
                  <td className="p-3 font-medium">{taka(p.amount)}</td>
                  <td className="p-3 capitalize">{p.provider}</td>
                  <td className="p-3"><StatusBadge status={p.status} /></td>
                  <td className="p-3">{new Date(p.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
export default function Page() { return <RequireAuth roles={["admin"]}><AdminPayments /></RequireAuth>; }
