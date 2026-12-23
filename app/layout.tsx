import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { AuthProvider } from "@/lib/auth";

export const metadata: Metadata = {
  title: "TurfBook BD — Book turf slots in Bangladesh",
  description: "Book hourly football turf slots in Chattogram and Dhaka, pay online, play.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-slate-50 text-slate-900 min-h-screen">
        <AuthProvider>
          <Navbar />
          <main className="max-w-6xl mx-auto px-4 py-6">{children}</main>
          <footer className="bg-emerald-900 text-emerald-100 mt-12">
            <div className="max-w-6xl mx-auto px-4 py-10 grid gap-8 sm:grid-cols-3">
              <div>
                <p className="text-white font-bold text-lg">TurfBook BD</p>
                <p className="text-sm mt-2">
                  Hourly turf and futsal court booking for Chattogram &amp; Dhaka.
                  Pick a slot, pay online, and play.
                </p>
              </div>
              <div>
                <p className="text-white font-semibold">Explore</p>
                <ul className="text-sm mt-2 space-y-1">
                  <li><Link href="/" className="hover:text-white">Home</Link></li>
                  <li><Link href="/#turfs" className="hover:text-white">Browse turfs</Link></li>
                  <li><Link href="/about" className="hover:text-white">About</Link></li>
                  <li><Link href="/login" className="hover:text-white">Login</Link></li>
                  <li><Link href="/register" className="hover:text-white">Create account</Link></li>
                  <li><Link href="/dashboard" className="hover:text-white">My dashboard</Link></li>
                </ul>
              </div>
              <div>
                <p className="text-white font-semibold">Contact</p>
                <ul className="text-sm mt-2 space-y-1">
                  <li>Chattogram &amp; Dhaka, Bangladesh</li>
                  <li>Open every day, 6 AM – 11 PM</li>
                  <li>Demo project for the Programming Hero hiring task</li>
                </ul>
              </div>
            </div>
            <div className="border-t border-emerald-700">
              <p className="max-w-6xl mx-auto px-4 py-4 text-center text-sm text-emerald-200">
                © {new Date().getFullYear()} TurfBook BD — built with Next.js, Express &amp; MongoDB
              </p>
            </div>
          </footer>
        </AuthProvider>
      </body>
    </html>
  );
}
