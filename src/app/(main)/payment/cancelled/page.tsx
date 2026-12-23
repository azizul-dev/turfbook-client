import { Suspense } from "react";
import type { Metadata } from "next";
import CheckoutError from "@/components/checkout/CheckoutError";
import PaymentCancelled from "@/components/checkout/PaymentCancelled";

export const metadata: Metadata = { title: "Payment cancelled | TurfBook" };

// Stripe sends the user here when they leave the payment page: /payment/cancelled?booking=...
export default function PaymentCancelledPage({ searchParams }: PageProps<"/payment/cancelled">) {
  return (
    <section className="mx-auto max-w-xl px-4 py-12 sm:px-6">
      <Suspense fallback={<div className="skeleton h-80 w-full" />}>
        <Result searchParams={searchParams} />
      </Suspense>
    </section>
  );
}

async function Result({ searchParams }: Pick<PageProps<"/payment/cancelled">, "searchParams">) {
  const { booking } = await searchParams;
  if (typeof booking !== "string" || !booking) {
    return <CheckoutError message="This link is not complete." />;
  }
  return <PaymentCancelled bookingId={booking} />;
}
