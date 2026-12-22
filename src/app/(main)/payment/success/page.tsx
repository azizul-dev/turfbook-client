import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { CalendarCheck, Search } from "lucide-react";
import BookingSummary from "@/components/checkout/BookingSummary";
import SuccessCheck from "@/components/checkout/SuccessCheck";
import { getTurfById } from "@/services/turfs";

export const metadata: Metadata = { title: "Payment successful | TurfBook" };

// Stripe sends the user here after paying.
// Real version: the URL has ?session_id=..., and the backend asks Stripe if it was really paid
// before the booking becomes "paid". Never trust this page alone.
export default function PaymentSuccessPage({ searchParams }: PageProps<"/payment/success">) {
  return (
    <section className="mx-auto max-w-xl px-4 py-12 sm:px-6">
      <Suspense fallback={<div className="skeleton h-96 w-full" />}>
        <PaymentResult searchParams={searchParams} />
      </Suspense>
    </section>
  );
}

async function PaymentResult({ searchParams }: Pick<PageProps<"/payment/success">, "searchParams">) {
  const params = await searchParams;
  const turf = await getTurfById(typeof params.turf === "string" ? params.turf : "");
  const date = typeof params.date === "string" ? params.date : "";
  const hour = Number(params.hour);
  const transactionId = typeof params.tx === "string" ? params.tx : "";

  return (
    <div className="text-center">
      <SuccessCheck />
      <h1 className="mt-6 text-3xl font-extrabold">Payment successful!</h1>
      <p className="mt-2 text-base-content/70">
        Your booking is <span className="badge badge-info">paid</span>. The owner will approve it soon.
      </p>
      {transactionId && (
        <p className="mt-3 text-sm text-base-content/60">
          Transaction ID: <span className="font-mono text-base-content">{transactionId}</span>
        </p>
      )}

      {turf && date && !Number.isNaN(hour) && (
        <div className="mt-8 text-left">
          <BookingSummary turf={turf} date={date} hour={hour} />
        </div>
      )}

      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        <Link href="/dashboard/customer/bookings" className="btn btn-primary">
          <CalendarCheck size={18} /> My bookings
        </Link>
        <Link href="/turfs" className="btn btn-outline">
          <Search size={18} /> Find more turfs
        </Link>
      </div>
    </div>
  );
}
