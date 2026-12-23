"use client";
// Home = turf listing. Search/filter/sort/pagination are sent to the
// server as query params; MongoDB does the work, we render one page.
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { api, Turf, taka } from "@/lib/api";
import { Loading, Empty, ErrorBox } from "@/components/ui";

const AREAS = ["Pahartali", "Agrabad", "Halishahar", "Khulshi", "Mirpur", "Uttara", "Dhanmondi", "Bashundhara"];

export default function HomePage() {
  const [turfs, setTurfs] = useState<Turf[]>([]);
  const [totalPages, setTotalPages] = useState(1);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [area, setArea] = useState("");
  const [surface, setSurface] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sort, setSort] = useState("newest");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams({ page: String(page), limit: "6", sort });
    if (search) params.set("search", search);
    if (area) params.set("area", area);
    if (surface) params.set("surface", surface);
    if (maxPrice) params.set("maxPrice", maxPrice);
    api(`/turfs?${params}`)
      .then((d: any) => { setTurfs(d.turfs); setTotalPages(d.totalPages); setError(""); })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [page, search, area, surface, maxPrice, sort]);

  const resetPage = (fn: (v: string) => void) => (e: any) => { fn(e.target.value); setPage(1); };

  return (
    <div>
      <section className="bg-emerald-700 text-white rounded-3xl p-6 sm:p-10 mb-6">
        <h1 className="text-3xl sm:text-4xl font-extrabold">Book your turf slot in minutes</h1>
        <p className="mt-2 text-emerald-100">Hourly football turf booking in Chattogram &amp; Dhaka. Pick a slot, pay online, just show up and play.</p>
      </section>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-6">
        <input className="input col-span-2 md:col-span-1" placeholder="Search turf name..." value={search} onChange={resetPage(setSearch)} />
        <select className="input" value={area} onChange={resetPage(setArea)}>
          <option value="">All areas</option>
          {AREAS.map((a) => <option key={a} value={a}>{a}</option>)}
        </select>
        <select className="input" value={surface} onChange={resetPage(setSurface)}>
          <option value="">All surfaces</option>
          <option value="artificial">Artificial</option>
          <option value="natural">Natural</option>
          <option value="futsal">Futsal</option>
        </select>
        <select className="input" value={maxPrice} onChange={resetPage(setMaxPrice)}>
          <option value="">Any price</option>
          <option value="1000">Up to ৳1,000</option>
          <option value="1500">Up to ৳1,500</option>
          <option value="2000">Up to ৳2,000</option>
        </select>
        <select className="input" value={sort} onChange={resetPage(setSort)}>
          <option value="newest">Newest</option>
          <option value="price-asc">Price: low to high</option>
          <option value="price-desc">Price: high to low</option>
          <option value="rating">Top rated</option>
          <option value="name">Name A-Z</option>
        </select>
      </div>

      {error && <ErrorBox text={error} />}
      {loading ? <Loading text="Loading turfs..." /> :
        turfs.length === 0 ? <Empty text="No turfs match your search. Try different filters." /> : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {turfs.map((turf) => (
              <Link key={turf._id} href={`/turfs/${turf._id}`} className="bg-white border rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition">
                <div className="relative h-44 bg-emerald-100">
                  {turf.imageUrl && <Image src={turf.imageUrl} alt={turf.name} fill className="object-cover" sizes="(max-width:768px) 100vw, 33vw" />}
                </div>
                <div className="p-4">
                  <div className="flex justify-between gap-2">
                    <h2 className="font-bold">{turf.name}</h2>
                    <span className="text-amber-500 text-sm">★ {turf.rating}</span>
                  </div>
                  <p className="text-sm text-slate-500">{turf.area}, {turf.city} · {turf.surface}</p>
                  <p className="mt-2 font-semibold text-emerald-700">{taka(turf.pricePerHour)} / hour</p>
                </div>
              </Link>
            ))}
          </div>
        )}

      <div className="flex justify-center items-center gap-3 mt-8">
        <button className="btn-ghost" disabled={page <= 1} onClick={() => setPage(page - 1)}>← Prev</button>
        <span className="text-sm">Page {page} of {totalPages}</span>
        <button className="btn-ghost" disabled={page >= totalPages} onClick={() => setPage(page + 1)}>Next →</button>
      </div>
    </div>
  );
}
