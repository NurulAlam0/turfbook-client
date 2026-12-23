"use client";
// Owner turf CRUD: create form + edit (fills the same form) + delete.
import { FormEvent, useCallback, useEffect, useState } from "react";
import { api, Turf, taka } from "@/lib/api";
import { Loading, Empty, ErrorBox, RequireAuth } from "@/components/ui";

const EMPTY_FORM = { name: "", city: "Chattogram", area: "", address: "", surface: "artificial", pricePerHour: 1200, description: "", imageUrl: "" };

function MyTurfs() {
  const [turfs, setTurfs] = useState<Turf[] | null>(null);
  const [form, setForm] = useState<any>(EMPTY_FORM);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const load = useCallback(() => {
    api("/turfs/mine").then((d: any) => setTurfs(d.turfs)).catch((e) => setError(e.message));
  }, []);
  useEffect(load, [load]);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (form.name.trim().length < 3) return setError("Turf name is too short");
    if (Number(form.pricePerHour) < 100) return setError("Price must be at least ৳100");
    setBusy(true); setError("");
    const body = JSON.stringify({ ...form, pricePerHour: Number(form.pricePerHour) });
    try {
      if (editingId) await api(`/turfs/${editingId}`, { method: "PUT", body });
      else await api("/turfs", { method: "POST", body });
      setForm(EMPTY_FORM); setEditingId(null); load();
    } catch (err: any) { setError(err.message); } finally { setBusy(false); }
  }

  const set = (key: string) => (e: any) => setForm({ ...form, [key]: e.target.value });

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">{editingId ? "Edit turf" : "Add a turf"}</h1>
      {error && <ErrorBox text={error} />}
      <form onSubmit={onSubmit} className="bg-white border rounded-3xl p-5 grid sm:grid-cols-2 gap-3 mb-6">
        <input className="input" placeholder="Turf name" value={form.name} onChange={set("name")} required />
        <input className="input" placeholder="Area (e.g. Pahartali)" value={form.area} onChange={set("area")} required />
        <select className="input" value={form.city} onChange={set("city")}>
          <option>Chattogram</option><option>Dhaka</option>
        </select>
        <select className="input" value={form.surface} onChange={set("surface")}>
          <option value="artificial">Artificial</option><option value="natural">Natural</option><option value="futsal">Futsal</option>
        </select>
        <input className="input" placeholder="Full address" value={form.address} onChange={set("address")} required />
        <input className="input" type="number" min={100} placeholder="Price per hour (৳)" value={form.pricePerHour} onChange={set("pricePerHour")} required />
        <input className="input sm:col-span-2" placeholder="Image URL (optional)" value={form.imageUrl} onChange={set("imageUrl")} />
        <textarea className="input sm:col-span-2" placeholder="Description" value={form.description} onChange={set("description")} />
        <div className="flex gap-2">
          <button className="btn" disabled={busy}>{editingId ? "Save changes" : "Add turf"}</button>
          {editingId && <button type="button" className="btn-ghost" onClick={() => { setEditingId(null); setForm(EMPTY_FORM); }}>Cancel edit</button>}
        </div>
      </form>

      {!turfs ? <Loading /> : turfs.length === 0 ? <Empty text="You have no turfs yet. Add your first one above." /> : (
        <div className="space-y-3">
          {turfs.map((t) => (
            <div key={t._id} className="bg-white border rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-bold">{t.name}</p>
                <p className="text-sm text-slate-500">{t.area}, {t.city} · {t.surface} · {taka(t.pricePerHour)}/hour</p>
              </div>
              <div className="flex gap-2">
                <button className="btn-ghost" onClick={() => { setEditingId(t._id); setForm({ ...t }); window.scrollTo({ top: 0, behavior: "smooth" }); }}>Edit</button>
                <button className="btn-ghost text-red-600" onClick={async () => {
                  if (!confirm(`Delete ${t.name}?`)) return;
                  try { await api(`/turfs/${t._id}`, { method: "DELETE" }); load(); }
                  catch (e: any) { setError(e.message); }
                }}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
export default function Page() { return <RequireAuth roles={["owner", "admin"]}><MyTurfs /></RequireAuth>; }
