"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth, dashboardPath } from "@/lib/auth";

export default function Navbar() {
  const { user, logout } = useAuth();
  const router = useRouter();
  return (
    <header className="bg-emerald-800 text-white sticky top-0 z-20">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
        <Link href="/" className="font-extrabold text-xl">⚽ TurfBook <span className="text-emerald-300">BD</span></Link>
        <nav className="flex items-center gap-3 text-sm">
          <Link href="/" className="hover:text-emerald-200">Home</Link>
          <Link href="/#turfs" className="hover:text-emerald-200">Turfs</Link>
          <Link href="/about" className="hover:text-emerald-200">About</Link>
          {user ? (
            <>
              <Link href={dashboardPath(user.role)} className="hover:text-emerald-200">Dashboard</Link>
              <span className="hidden sm:inline text-emerald-200">{user.name} ({user.role})</span>
              <button
                onClick={async () => { await logout(); router.push("/"); }}
                className="bg-white text-emerald-800 px-3 py-1 rounded-lg font-medium"
              >Logout</button>
            </>
          ) : (
            <>
              <Link href="/login" className="hover:text-emerald-200">Login</Link>
              <Link href="/register" className="bg-white text-emerald-800 px-3 py-1 rounded-lg font-medium">Register</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
