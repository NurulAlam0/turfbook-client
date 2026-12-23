"use client";
import { FormEvent, Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { api, User } from "@/lib/api";
import { useAuth, dashboardPath } from "@/lib/auth";
import { ErrorBox } from "@/components/ui";
import GoogleButton from "@/components/GoogleButton";

function RegisterForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("player");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const { setUser } = useAuth();
  const router = useRouter();
  const params = useSearchParams();

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    // Client-side validation (server validates again with zod).
    if (name.trim().length < 2) return setError("Name is too short");
    if (!email.includes("@")) return setError("Enter a valid email");
    if (password.length < 6) return setError("Password must be at least 6 characters");
    setBusy(true); setError("");
    try {
      const data = await api<{ user: User }>("/auth/register", {
        method: "POST", body: JSON.stringify({ name, email, password, role }),
      });
      setUser(data.user);
      router.push(params.get("next") || dashboardPath(data.user.role));
    } catch (err: any) { setError(err.message); } finally { setBusy(false); }
  }

  return (
    <div className="max-w-md mx-auto bg-white border rounded-3xl p-6 shadow-sm">
      <h1 className="text-2xl font-bold mb-4">Create your account</h1>
      {error && <ErrorBox text={error} />}
      <form onSubmit={onSubmit} className="space-y-3">
        <input className="input" placeholder="Full name" value={name} onChange={(e) => setName(e.target.value)} required />
        <input className="input" type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input className="input" type="password" placeholder="Password (min 6 characters)" value={password} onChange={(e) => setPassword(e.target.value)} required />
        <label className="block text-sm">I am a
          <select className="input mt-1" value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="player">Player — I want to book turfs</option>
            <option value="owner">Turf owner — I want to list my turf</option>
          </select>
        </label>
        <button className="btn w-full" disabled={busy}>{busy ? "Creating..." : "Register"}</button>
      </form>
      <div className="my-4 text-center text-sm text-slate-400">or</div>
      <GoogleButton />
      <p className="text-sm mt-4 text-center">Already have an account? <Link className="text-emerald-700 font-medium" href="/login">Login</Link></p>
    </div>
  );
}

export default function RegisterPage() {
  return <Suspense><RegisterForm /></Suspense>;
}
