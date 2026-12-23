"use client";
// Small shared UI pieces: loading / empty / error states + stat card + guard.
import { ReactNode, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuth, dashboardPath } from "@/lib/auth";

export function Loading({ text = "Loading..." }: { text?: string }) {
  return <div className="py-16 text-center text-slate-500 animate-pulse">{text}</div>;
}
export function Empty({ text }: { text: string }) {
  return <div className="py-16 text-center text-slate-500 border border-dashed rounded-2xl">{text}</div>;
}
export function ErrorBox({ text }: { text: string }) {
  return <div className="my-4 rounded-xl bg-red-50 border border-red-200 text-red-700 px-4 py-3 text-sm">{text}</div>;
}
export function StatCard({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-2xl bg-white border p-5 shadow-sm">
      <p className="text-sm text-slate-500">{label}</p>
      <p className="text-3xl font-bold text-emerald-700 mt-1">{value}</p>
    </div>
  );
}
export function StatusBadge({ status }: { status: string }) {
  const colors: Record<string, string> = {
    Pending: "bg-amber-100 text-amber-800", Paid: "bg-sky-100 text-sky-800",
    Approved: "bg-emerald-100 text-emerald-800", Completed: "bg-slate-200 text-slate-700",
    Cancelled: "bg-red-100 text-red-700", paid: "bg-emerald-100 text-emerald-800",
    unpaid: "bg-amber-100 text-amber-800",
  };
  return <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${colors[status] || "bg-slate-100"}`}>{status}</span>;
}

// Private-route guard. If not logged in, go to /login?next=<this page>
// so after login the user returns to the page they wanted.
export function RequireAuth({ roles, children }: { roles?: string[]; children: ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  useEffect(() => {
    if (loading) return;
    if (!user) router.replace(`/login?next=${encodeURIComponent(pathname)}`);
    else if (roles && !roles.includes(user.role)) router.replace(dashboardPath(user.role));
  }, [user, loading, pathname, roles, router]);
  if (loading) return <Loading text="Checking your session..." />;
  if (!user || (roles && !roles.includes(user.role))) return <Loading text="Redirecting..." />;
  return <>{children}</>;
}
