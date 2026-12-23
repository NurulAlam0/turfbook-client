import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About — TurfBook BD",
  description: "How TurfBook BD works: players book hourly turf slots, owners manage their grounds, admins keep the platform clean.",
};

const ROLES = [
  {
    title: "Players",
    text: "Search turfs by area, surface and price, pick a free hour, pay online, and track every booking from your dashboard.",
  },
  {
    title: "Owners",
    text: "List your turf with photos and hourly price, approve or complete booking requests, and see your earnings at a glance.",
  },
  {
    title: "Admins",
    text: "See every user, booking and payment, change roles, and block accounts that misuse the platform.",
  },
];

const FEATURES = [
  ["No double bookings", "The server locks each turf, date and hour. A second booking for the same slot is rejected automatically."],
  ["Verified online payment", "Payments go through Stripe, and a booking is marked Paid only after our server confirms it with Stripe."],
  ["Secure accounts", "Email/password and Google login, with JWT sessions in httpOnly cookies and role checks on every private API."],
  ["Live slot availability", "Booked hours are disabled on the turf page, so what you see is what you can book."],
];

export default function AboutPage() {
  return (
    <div>
      <section className="relative overflow-hidden rounded-3xl text-white mb-10">
        <Image
          src="https://images.unsplash.com/photo-1459865264687-595d652de67e?w=1600&q=80"
          alt="Football ground at dusk"
          fill
          priority
          className="object-cover"
          sizes="(max-width:768px) 100vw, 1152px"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/90 via-emerald-900/70 to-transparent" />
        <div className="relative p-6 sm:p-12">
          <p className="inline-block bg-emerald-500/90 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
            About TurfBook BD
          </p>
          <h1 className="mt-4 text-4xl sm:text-5xl font-extrabold leading-tight max-w-2xl">
            Booking a turf should be as easy as playing on one.
          </h1>
          <p className="mt-3 text-emerald-100 max-w-xl">
            In Chattogram and Dhaka, finding a free turf hour usually means phone calls,
            Facebook messages and crossed fingers. TurfBook BD puts every slot online —
            see what is free, pay, and play.
          </p>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-extrabold mb-4">Who it is for</h2>
        <div className="grid sm:grid-cols-3 gap-4">
          {ROLES.map((role) => (
            <div key={role.title} className="bg-white border rounded-2xl p-5 shadow-sm">
              <h3 className="font-bold text-emerald-800">{role.title}</h3>
              <p className="text-sm text-slate-600 mt-1">{role.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid md:grid-cols-2 gap-8 items-center mb-10">
        <div className="relative h-72 rounded-3xl overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1560272564-c83b66b1ad12?w=1200&q=80"
            alt="Stadium lights over a green pitch"
            fill
            className="object-cover"
            sizes="(max-width:768px) 100vw, 50vw"
          />
        </div>
        <div>
          <h2 className="text-2xl font-extrabold mb-4">Built to be trusted</h2>
          <ul className="space-y-4">
            {FEATURES.map(([title, text]) => (
              <li key={title}>
                <p className="font-bold text-emerald-800">{title}</p>
                <p className="text-sm text-slate-600">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-emerald-800 text-white rounded-3xl p-6 sm:p-10 text-center">
        <h2 className="text-3xl font-extrabold">Ready to play?</h2>
        <p className="text-emerald-100 mt-2">Browse turfs in Chattogram and Dhaka and lock your hour today.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/#turfs" className="bg-white text-emerald-900 font-bold px-5 py-2.5 rounded-xl hover:bg-emerald-100 transition">
            Browse turfs
          </Link>
          <Link href="/register" className="border border-white/70 font-bold px-5 py-2.5 rounded-xl hover:bg-white/10 transition">
            Create account
          </Link>
        </div>
        <p className="text-xs text-emerald-200 mt-6">
          TurfBook BD is a demo project built with Next.js, Express and MongoDB for the Programming Hero hiring task.
        </p>
      </section>
    </div>
  );
}
