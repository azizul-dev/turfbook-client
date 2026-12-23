"use client";

import Link from "next/link";
import { CalendarCheck, CircleX, RotateCcw } from "lucide-react";
import useData from "@/hooks/useData";
import { cancelBooking } from "@/services/bookings";

// The player pressed "back" on Stripe's page without paying.
// We cancel the unpaid booking, so the slot is free again (for them and for everyone else).
export default function PaymentCancelled({ bookingId }: { bookingId: string }) {
  const { data: booking, error, isLoading } = useData(() => cancelBooking(bookingId), bookingId);

  if (isLoading) {
    return (
      <div role="status" className="flex flex-col items-center gap-4 py-20">
        <span className="loading loading-spinner loading-lg text-primary" />
        <p className="font-semibold">Releasing your slot...</p>
      </div>
    );
  }

  return (
    <div className="mx-auto flex max-w-md flex-col items-center rounded-box border border-base-300 bg-base-200 px-6 py-14 text-center">
      <span className="flex size-16 items-center justify-center rounded-full bg-warning/15 text-warning">
        <CircleX size={30} />
      </span>
      <h1 className="mt-5 text-2xl font-bold">Payment cancelled</h1>
      {booking ? (
        <>
          <p className="mt-2 text-base-content/70">No money was taken. The slot is free again, so you can pick it once more.</p>
          <Link href={`/turfs/${booking.turfId}`} className="btn btn-primary mt-6">
            <RotateCcw size={18} /> Choose a slot again
          </Link>
        </>
      ) : (
        <>
          {/* e.g. the booking was already paid or cancelled */}
          <p className="mt-2 text-base-content/70">{error}</p>
          <Link href="/dashboard/customer/bookings" className="btn btn-primary mt-6">
            <CalendarCheck size={18} /> Check my bookings
          </Link>
        </>
      )}
    </div>
  );
}
