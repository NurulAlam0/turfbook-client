import type { Metadata } from "next";
import "./globals.css";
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
          <footer className="text-center text-sm text-slate-500 py-8">
            TurfBook BD — hourly turf booking for Chattogram &amp; Dhaka
          </footer>
        </AuthProvider>
      </body>
    </html>
  );
}
