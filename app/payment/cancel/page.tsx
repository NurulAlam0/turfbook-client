import Link from "next/link";
export default function CancelPage() {
  return (
    <div className="max-w-md mx-auto bg-white border rounded-3xl p-6 text-center">
      <h1 className="text-2xl font-bold">Payment cancelled</h1>
      <p className="text-sm text-slate-500 mt-2">Your booking is still Pending. You can pay from My Bookings, or cancel it to free the slot.</p>
      <Link href="/dashboard/my-bookings" className="btn inline-block mt-4">Go to my bookings</Link>
    </div>
  );
}
