# TurfBook BD — Client

Frontend for **TurfBook BD**, an hourly football turf booking platform for Chattogram & Dhaka. Browse turfs, pick a date and hour, pay online, and track your booking — while turf owners manage their grounds and an admin oversees everything.

- **Live site:** https://turfbook-client-self.vercel.app
- **Live API:** https://turfbook-server-theta.vercel.app
- **Server repo:** https://github.com/NurulAlam0/turfbook-server

## Roles & dashboards

- **Player** — overview stats, my bookings with payment status, pay/cancel/delete own bookings
- **Owner** — overview stats (turfs, bookings, revenue), turf CRUD, approve/complete booking requests
- **Admin** — platform stats with bookings-by-status chart, all users (change role, block/unblock, delete), all bookings, all payments, all turfs

After login each role lands on its own dashboard with its own menu. Private routes redirect to `/login?next=<page>` and return you to that page after login. Reloading a private page keeps you logged in because the session is restored from the httpOnly cookie via `GET /api/auth/me`.

## Features

- Turf listing with server-side search, area/surface/price filters, sorting and pagination
- Turf details with live slot availability (booked hours are disabled)
- Booking → Stripe Checkout (sandbox) → server-verified payment → owner approval
- Email/password + Google login
- Responsive (mobile/tablet/desktop), loading / empty / error states everywhere
- Client-side form validation (server validates again with zod)

## Tech stack

Next.js (App Router), TypeScript, Tailwind CSS. Talks to the Express + MongoDB API in the server repo.

## Design decision: token storage

The JWT lives in an **httpOnly cookie** set by the server — this frontend never reads or stores the token, so XSS cannot steal it from `localStorage`. Every API call uses `credentials: "include"` (see `lib/api.ts`), and `lib/auth.tsx` restores the user on page load from `/api/auth/me`.

## Local run

```bash
npm install
cp .env.example .env.local   # set NEXT_PUBLIC_API_URL (+ Google client ID)
npm run dev                  # http://localhost:3000 (server must run on :5000)
npm run build                # production build check
```

## Environment variables

See `.env.example`: `NEXT_PUBLIC_API_URL` (e.g. `https://turfbook-server-theta.vercel.app/api`), `NEXT_PUBLIC_GOOGLE_CLIENT_ID`.

> If `NEXT_PUBLIC_GOOGLE_CLIENT_ID` is empty, the login/register pages show a clear note instead of a broken Google button. Set it (and the same value on the server) to enable Google login.

## Demo logins

Password for all: `TurfBook@123` — Admin `admin@turfbook.bd` · Owner `owner@turfbook.bd` · Player `player@turfbook.bd` (created by the server seed script).

## Deploy (Vercel)

Import the repo, set the two env vars above (API URL = your Vercel server URL + `/api`), deploy. Then set the server's `CLIENT_URL` to this Vercel URL and redeploy the server so CORS + cookies work.
