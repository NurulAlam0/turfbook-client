"use client";
import { useCallback, useEffect, useState } from "react";
import { api } from "@/lib/api";
import { Loading, Empty, ErrorBox, RequireAuth } from "@/components/ui";

function AdminUsers() {
  const [users, setUsers] = useState<any[] | null>(null);
  const [error, setError] = useState("");
  const load = useCallback(() => {
    api("/admin/users").then((d: any) => setUsers(d.users)).catch((e) => setError(e.message));
  }, []);
  useEffect(load, [load]);

  async function act(fn: () => Promise<any>) {
    try { await fn(); load(); } catch (e: any) { setError(e.message); }
  }
  if (!users) return error ? <ErrorBox text={error} /> : <Loading />;
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">All users</h1>
      {error && <ErrorBox text={error} />}
      {users.length === 0 ? <Empty text="No users yet." /> : (
        <div className="overflow-x-auto bg-white border rounded-3xl">
          <table className="w-full text-sm min-w-[640px]">
            <thead><tr className="text-left border-b bg-slate-50">
              <th className="p-3">Name</th><th className="p-3">Email</th><th className="p-3">Role</th><th className="p-3">Status</th><th className="p-3">Actions</th>
            </tr></thead>
            <tbody>
              {users.map((u) => (
                <tr key={u._id} className="border-b last:border-0">
                  <td className="p-3 font-medium">{u.name}</td>
                  <td className="p-3">{u.email}</td>
                  <td className="p-3">
                    <select className="input !w-auto !py-1" value={u.role}
                      onChange={(e) => act(() => api(`/admin/users/${u._id}/role`, { method: "PATCH", body: JSON.stringify({ role: e.target.value }) }))}>
                      <option value="player">player</option><option value="owner">owner</option><option value="admin">admin</option>
                    </select>
                  </td>
                  <td className="p-3">{u.isBlocked ? <span className="text-red-600 font-medium">Blocked</span> : <span className="text-emerald-700">Active</span>}</td>
                  <td className="p-3"><div className="flex gap-2">
                    <button className="btn-ghost" onClick={() => act(() =>
                      api(`/admin/users/${u._id}/block`, { method: "PATCH", body: JSON.stringify({ isBlocked: !u.isBlocked }) }))}>
                      {u.isBlocked ? "Unblock" : "Block"}
                    </button>
                    <button className="btn-ghost text-red-600" onClick={() => {
                      if (confirm(`Delete ${u.email}?`)) act(() => api(`/admin/users/${u._id}`, { method: "DELETE" }));
                    }}>Delete</button>
                  </div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
export default function Page() { return <RequireAuth roles={["admin"]}><AdminUsers /></RequireAuth>; }
