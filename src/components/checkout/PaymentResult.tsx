"use client";

import Link from "next/link";
import { CalendarCheck, CircleAlert, Search } from "lucide-react";
import BookingSummary from "@/components/checkout/BookingSummary";
import SuccessCheck from "@/components/checkout/SuccessCheck";
import useData from "@/hooks/useData";
import { verifyPayment } from "@/services/bookings";
import { getTurfById } from "@/services/turfs";

// 1. Ask our server to verify the Stripe payment  2. Load the turf for the summary card
async function verifyAndLoad(sessionId: string) {
  const { booking, payment } = await verifyPayment(sessionId);
  const turf = await getTurfById(booking.turfId);
  return { booking, payment, turf };
}

export default function PaymentResult({ sessionId }: { sessionId: string }) {
  const { data, error, isLoading } = useData(() => verifyAndLoad(sessionId), sessionId);

  if (isLoading) {
    return (
      <div role="status" className="flex flex-col items-center gap-4 py-20 text-center">
        <span className="loading loading-spinner loading-lg text-primary" />
        <p className="font-semibold">Checking your payment with Stripe...</p>
        <p className="text-sm text-base-content/60">Please don&apos;t close this page.</p>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center rounded-box border border-error/30 bg-error/5 px-6 py-14 text-center">
        <span className="flex size-16 items-center justify-center rounded-full bg-error/15 text-error">
          <CircleAlert size={30} />
        </span>
        <h1 className="mt-5 text-2xl font-bold">We couldn&apos;t confirm this payment</h1>
        <p className="mt-2 text-base-content/70">{error ?? "Payment was not completed"}</p>
        <Link href="/dashboard/customer/bookings" className="btn btn-primary mt-6">
          <CalendarCheck size={18} /> Check my bookings
        </Link>
      </div>
    );
  }

  const { booking, payment, turf } = data;
  return (
    <div className="text-center">
      <SuccessCheck />
      <h1 className="mt-6 text-3xl font-extrabold">Payment successful!</h1>
      <p className="mt-2 text-base-content/70">
        Your booking is <span className="badge badge-info">{booking.status}</span>. The owner will approve it soon.
      </p>
      <p className="mt-3 break-all text-sm text-base-content/60">
        Transaction ID: <span className="font-mono text-base-content">{payment.transactionId}</span>
      </p>

      {turf && (
        <div className="mt-8 text-left">
          <BookingSummary turf={turf} date={booking.date} hour={booking.startHour} />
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
