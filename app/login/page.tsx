"use client";
import { FormEvent, Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { api, User } from "@/lib/api";
import { useAuth, dashboardPath } from "@/lib/auth";
import { ErrorBox } from "@/components/ui";
import GoogleButton from "@/components/GoogleButton";

function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const { setUser } = useAuth();
  const router = useRouter();
  const params = useSearchParams();

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email.includes("@")) return setError("Enter a valid email");
    if (!password) return setError("Enter your password");
    setBusy(true); setError("");
    try {
      const data = await api<{ user: User }>("/auth/login", {
        method: "POST", body: JSON.stringify({ email, password }),
      });
      setUser(data.user);
      // Redirect back to the page the user originally wanted (?next=).
      router.push(params.get("next") || dashboardPath(data.user.role));
    } catch (err: any) { setError(err.message); } finally { setBusy(false); }
  }

  return (
    <div className="max-w-md mx-auto bg-white border rounded-3xl p-6 shadow-sm">
      <h1 className="text-2xl font-bold mb-4">Login to TurfBook BD</h1>
      {error && <ErrorBox text={error} />}
      <form onSubmit={onSubmit} className="space-y-3">
        <input className="input" type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input className="input" type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        <button className="btn w-full" disabled={busy}>{busy ? "Logging in..." : "Login"}</button>
      </form>
      <div className="my-4 text-center text-sm text-slate-400">or</div>
      <GoogleButton />
      <p className="text-sm mt-4 text-center">New here? <Link className="text-emerald-700 font-medium" href="/register">Create account</Link></p>
      <div className="mt-4 bg-slate-50 rounded-xl p-3 text-xs text-slate-600">
        <p className="font-semibold">Demo logins (password: TurfBook@123)</p>
        <p>Admin: admin@turfbook.bd · Owner: owner@turfbook.bd · Player: player@turfbook.bd</p>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return <Suspense><LoginForm /></Suspense>;
}
