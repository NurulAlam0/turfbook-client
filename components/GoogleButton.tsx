"use client";
// Google Identity Services button. Google gives us an ID token (credential);
// our server verifies it and issues our own JWT cookie.
import { useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { api, User } from "@/lib/api";
import { useAuth, dashboardPath } from "@/lib/auth";

declare global { interface Window { google?: any } }

export default function GoogleButton() {
  const ref = useRef<HTMLDivElement>(null);
  const [error, setError] = useState("");
  const { setUser } = useAuth();
  const router = useRouter();
  const params = useSearchParams();
  const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;

  useEffect(() => {
    if (!clientId || !ref.current) return;
    const script = document.createElement("script");
    script.src = "https://accounts.google.com/gsi/client";
    script.async = true;
    script.onload = () => {
      window.google.accounts.id.initialize({
        client_id: clientId,
        callback: async (response: any) => {
          try {
            const data = await api<{ user: User }>("/auth/google", {
              method: "POST",
              body: JSON.stringify({ credential: response.credential }),
            });
            setUser(data.user);
            router.push(params.get("next") || dashboardPath(data.user.role));
          } catch (e: any) { setError(e.message); }
        },
      });
      window.google.accounts.id.renderButton(ref.current, { theme: "outline", size: "large", width: 320 });
    };
    document.body.appendChild(script);
  }, [clientId, params, router, setUser]);

  if (!clientId) {
    return <p className="text-sm text-slate-500 border border-dashed rounded-xl px-3 py-2 text-center">
      Google login will appear here once NEXT_PUBLIC_GOOGLE_CLIENT_ID is configured.
    </p>;
  }
  return <div><div ref={ref} className="flex justify-center" />{error && <p className="text-red-600 text-sm mt-2">{error}</p>}</div>;
}
