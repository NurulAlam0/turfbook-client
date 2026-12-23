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
  const [featured, setFeatured] = useState<Turf[]>([]);
  const [total, setTotal] = useState(0);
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
      .then((d: any) => { setTurfs(d.turfs); setTotalPages(d.totalPages); setTotal(d.total); setError(""); })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [page, search, area, surface, maxPrice, sort]);

  // Featured = top-rated turfs, fetched once from the same API.
  useEffect(() => {
    api("/turfs?sort=rating&limit=3").then((d: any) => setFeatured(d.turfs)).catch(() => {});
  }, []);

  const resetPage = (fn: (v: string) => void) => (e: any) => { fn(e.target.value); setPage(1); };

  return (
    <div>
      <section className="relative overflow-hidden rounded-3xl mb-8 text-white">
        <Image
          src="https://images.unsplash.com/photo-1529900748604-07564a03e7a6?w=1600&q=80"
          alt="Football turf under floodlights"
          fill
          priority
          className="object-cover"
          sizes="(max-width:768px) 100vw, 1152px"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/90 via-emerald-900/70 to-emerald-900/20" />
        <div className="relative p-6 sm:p-12">
          <p className="inline-block bg-emerald-500/90 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
            Chattogram &amp; Dhaka
          </p>
          <h1 className="mt-4 text-4xl sm:text-5xl font-extrabold leading-tight max-w-2xl">
            Your next match starts with one tap.
          </h1>
          <p className="mt-3 text-emerald-100 max-w-xl">
            Book hourly football turf and futsal slots, pay online, and just show up and play.
            No phone calls, no double bookings — the slot you pay for is yours.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#turfs" className="bg-white text-emerald-900 font-bold px-5 py-2.5 rounded-xl hover:bg-emerald-100 transition">
              Browse turfs
            </a>
            <Link href="/about" className="border border-white/70 font-bold px-5 py-2.5 rounded-xl hover:bg-white/10 transition">
              How it works
            </Link>
          </div>
          <div className="mt-8 flex flex-wrap gap-6 text-sm">
            <span><strong className="text-2xl block">{total || "—"}</strong> turfs listed</span>
            <span><strong className="text-2xl block">2</strong> cities covered</span>
            <span><strong className="text-2xl block">6 AM – 11 PM</strong> daily slots</span>
            <span><strong className="text-2xl block">৳800+</strong> per hour</span>
          </div>
        </div>
      </section>

      <section className="grid sm:grid-cols-3 gap-4 mb-10">
        {[
          ["1 · Pick your turf", "Search by area, surface and price. Ratings and photos help you choose."],
          ["2 · Book & pay online", "Choose a free hour and pay securely with card. Your slot is locked instantly."],
          ["3 · Show up & play", "The owner approves your booking. Bring your team — balls and bibs are on the house at most venues."],
        ].map(([title, text]) => (
          <div key={title} className="bg-white border rounded-2xl p-5 shadow-sm">
            <h2 className="font-bold text-emerald-800">{title}</h2>
            <p className="text-sm text-slate-600 mt-1">{text}</p>
          </div>
        ))}
      </section>

      {featured.length > 0 && (
        <section className="mb-10">
          <h2 className="text-2xl font-extrabold mb-4">Top rated turfs</h2>
          <div className="grid sm:grid-cols-3 gap-5">
            {featured.map((turf) => (
              <Link key={turf._id} href={`/turfs/${turf._id}`} className="relative rounded-2xl overflow-hidden h-52 group">
                {turf.imageUrl && <Image src={turf.imageUrl} alt={turf.name} fill className="object-cover group-hover:scale-105 transition duration-300" sizes="(max-width:768px) 100vw, 33vw" />}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-0 p-4 text-white">
                  <p className="font-bold">{turf.name}</p>
                  <p className="text-sm text-emerald-200">★ {turf.rating} · {turf.area}, {turf.city} · {taka(turf.pricePerHour)}/hour</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      <h2 id="turfs" className="text-2xl font-extrabold mb-4 scroll-mt-24">All turfs</h2>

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

      <section className="mt-12 grid md:grid-cols-2 gap-8">
        <div>
          <h2 className="text-2xl font-extrabold mb-4">Frequently asked questions</h2>
          {[
            ["Can someone else take my slot?", "No. Once your booking is created, that hour is locked on the server. A second booking for the same turf, date and hour is rejected automatically."],
            ["How do I pay?", "Online by card through Stripe. Your booking is marked Paid only after our server verifies the payment with Stripe."],
            ["What if I need to cancel?", "Open My Bookings from your dashboard and cancel. The slot becomes free for other players immediately."],
            ["I own a turf. Can I list it?", "Yes — register as an owner, add your turf with photos and price, and approve booking requests from your dashboard."],
          ].map(([q, a]) => (
            <details key={q} className="bg-white border rounded-xl p-4 mb-3">
              <summary className="font-semibold cursor-pointer">{q}</summary>
              <p className="text-sm text-slate-600 mt-2">{a}</p>
            </details>
          ))}
        </div>
        <div className="relative overflow-hidden rounded-3xl text-white min-h-64">
          <Image src="https://images.unsplash.com/photo-1575361204480-aadea25e6e68?w=1200&q=80" alt="Players on a floodlit turf" fill className="object-cover" sizes="(max-width:768px) 100vw, 50vw" />
          <div className="absolute inset-0 bg-emerald-950/70" />
          <div className="relative p-8">
            <h2 className="text-2xl font-extrabold">Own a turf?</h2>
            <p className="text-emerald-100 mt-2 text-sm">
              List your ground, set your price, and manage bookings and payments from one dashboard.
            </p>
            <Link href="/register" className="inline-block mt-5 bg-white text-emerald-900 font-bold px-5 py-2.5 rounded-xl hover:bg-emerald-100 transition">
              Join as an owner
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
