import { Suspense } from "react";
import type { Metadata } from "next";
import CheckoutError from "@/components/checkout/CheckoutError";
import PaymentResult from "@/components/checkout/PaymentResult";

export const metadata: Metadata = { title: "Payment | TurfBook" };

// Stripe sends the user here after paying: /payment/success?session_id=cs_test_...
// This page never trusts the URL alone. PaymentResult asks our server,
// and the server asks Stripe whether the session was really paid.
export default function PaymentSuccessPage({ searchParams }: PageProps<"/payment/success">) {
  return (
    <section className="mx-auto max-w-xl px-4 py-12 sm:px-6">
      <Suspense fallback={<div className="skeleton h-96 w-full" />}>
        <Result searchParams={searchParams} />
      </Suspense>
    </section>
  );
}

async function Result({ searchParams }: Pick<PageProps<"/payment/success">, "searchParams">) {
  const { session_id: sessionId } = await searchParams;
  if (typeof sessionId !== "string" || !sessionId) {
    return <CheckoutError message="This payment link is not complete." />;
  }
  return <PaymentResult sessionId={sessionId} />;
}
