"use client";
// Dashboard shell: each role sees its own menu.
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/lib/auth";
import { RequireAuth } from "@/components/ui";

const MENUS: Record<string, { href: string; label: string }[]> = {
  player: [
    { href: "/dashboard/player", label: "Overview" },
    { href: "/dashboard/my-bookings", label: "My Bookings" },
    { href: "/", label: "Browse Turfs" },
  ],
  owner: [
    { href: "/dashboard/owner", label: "Overview" },
    { href: "/dashboard/my-turfs", label: "My Turfs" },
    { href: "/dashboard/owner-bookings", label: "Booking Requests" },
  ],
  admin: [
    { href: "/dashboard/admin", label: "Overview" },
    { href: "/dashboard/admin-users", label: "All Users" },
    { href: "/dashboard/all-bookings", label: "All Bookings" },
    { href: "/dashboard/admin-payments", label: "All Payments" },
    { href: "/dashboard/my-turfs", label: "All Turfs" },
  ],
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const pathname = usePathname();
  return (
    <RequireAuth>
      <div className="grid md:grid-cols-[220px_1fr] gap-6">
        <aside className="bg-white border rounded-3xl p-4 h-fit">
          <p className="font-bold">{user?.name}</p>
          <p className="text-xs uppercase tracking-wide text-emerald-700 font-semibold mb-3">{user?.role} dashboard</p>
          <nav className="flex md:flex-col gap-2 flex-wrap">
            {user && MENUS[user.role].map((item) => (
              <Link key={item.href} href={item.href}
                className={`px-3 py-2 rounded-lg text-sm ${pathname === item.href ? "bg-emerald-700 text-white" : "hover:bg-slate-100"}`}>
                {item.label}
              </Link>
            ))}
          </nav>
        </aside>
        <section>{children}</section>
      </div>
    </RequireAuth>
  );
}
