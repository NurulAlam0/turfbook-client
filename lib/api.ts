// One small API helper for the whole app.
// credentials: "include" sends the httpOnly JWT cookie with every request.
export const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

export async function api<T = any>(path: string, options: RequestInit = {}): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    credentials: "include",
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Something went wrong");
  return data as T;
}

export type Role = "player" | "owner" | "admin";
export interface User { id: string; name: string; email: string; role: Role; avatar?: string; isBlocked?: boolean }
export interface Turf {
  _id: string; name: string; city: string; area: string; address: string;
  surface: string; pricePerHour: number; rating: number; description: string;
  imageUrl: string; owner?: { _id: string; name: string } | string;
}
export interface Booking {
  _id: string; date: string; slotStart: number; slotEnd: number;
  totalPrice: number; status: string; paymentStatus: string;
  turf: any; player?: any;
}

export const taka = (n: number) => `৳${n.toLocaleString("en-IN")}`;
export const hourLabel = (h: number) => {
  const suffix = h >= 12 ? "PM" : "AM";
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return `${hour12}:00 ${suffix}`;
};
