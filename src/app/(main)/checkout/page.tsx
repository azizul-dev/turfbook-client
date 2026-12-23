import { Suspense } from "react";
import type { Metadata } from "next";
import { connection } from "next/server";
import { ShieldCheck } from "lucide-react";
import BookingSummary from "@/components/checkout/BookingSummary";
import PayButton from "@/components/checkout/PayButton";
import CheckoutError from "@/components/checkout/CheckoutError";
import { getTurfById } from "@/services/turfs";
import { checkSlot } from "@/services/bookings";

export const metadata: Metadata = { title: "Checkout | TurfBook" };

// Private page (guarded by src/proxy.ts): /checkout?turf=t1&date=2026-12-24&hour=18
export default function CheckoutPage({ searchParams }: PageProps<"/checkout">) {
  return (
    <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <Suspense fallback={<div className="skeleton h-96 w-full" />}>
        <Checkout searchParams={searchParams} />
      </Suspense>
    </section>
  );
}

async function Checkout({ searchParams }: Pick<PageProps<"/checkout">, "searchParams">) {
  const params = await searchParams;
  await connection(); // checkSlot reads the current time, so this part runs fresh on every request
  const turfId = typeof params.turf === "string" ? params.turf : "";
  const date = typeof params.date === "string" ? params.date : "";
  const startHour = Number(params.hour);

  // Check the slot again: it may be taken since the user picked it, or the link may be edited by hand
  const error = await checkSlot({ turfId, date, startHour });
  const turf = await getTurfById(turfId);
  if (error || !turf) {
    return <CheckoutError message={error ?? "This turf does not exist."} turfId={turf?._id} />;
  }

  return (
    <>
      {/* Steps: Choose slot (done) -> Pay (now) -> Confirmed */}
      <ul className="steps w-full">
        <li className="step step-primary">Choose slot</li>
        <li className="step step-primary">Pay</li>
        <li className="step">Confirmed</li>
      </ul>

      <h1 className="mt-8 text-3xl font-extrabold sm:text-4xl">Confirm and pay</h1>
      <p className="mt-2 flex items-center gap-2 text-base-content/70">
        <ShieldCheck size={18} className="text-primary" /> We hold your slot for 30 minutes while you pay. It is confirmed only after Stripe verifies the payment.
      </p>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <BookingSummary turf={turf} date={date} hour={startHour} />
        <PayButton slot={{ turfId, date, startHour }} amount={turf.pricePerHour} />
      </div>
    </>
  );
}
