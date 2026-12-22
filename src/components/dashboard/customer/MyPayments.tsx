"use client";

import useAuth from "@/hooks/useAuth";
import useData from "@/hooks/useData";
import { getMyPayments } from "@/services/bookings";
import { formatDate, formatPrice } from "@/lib/utils";
import EmptyState from "@/components/ui/EmptyState";
import { PaymentBadge } from "../StatusBadge";
import LoadError from "../LoadError";

export default function MyPayments() {
  const { user } = useAuth();
  const userId = user?._id ?? "";
  const { data: payments, isLoading, error, reload } = useData(() => getMyPayments(userId), userId);

  if (!user || isLoading) return <div className="skeleton h-80 w-full" />;
  if (error || !payments) return <LoadError message={error ?? "Could not load payments"} onRetry={reload} />;
  if (payments.length === 0) {
    return <EmptyState title="No payments yet" text="Your paid bookings will show here." actionLabel="Find a turf" actionHref="/turfs" />;
  }

  const paid = payments.filter((p) => p.status === "succeeded").reduce((sum, p) => sum + p.amount, 0);
  const refunded = payments.filter((p) => p.status === "refunded").reduce((sum, p) => sum + p.amount, 0);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <div className="rounded-box border border-base-300 bg-base-200 p-5">
          <p className="text-sm text-base-content/60">Total paid</p>
          <p className="mt-2 text-3xl font-extrabold text-primary">{formatPrice(paid)}</p>
        </div>
        <div className="rounded-box border border-base-300 bg-base-200 p-5">
          <p className="text-sm text-base-content/60">Refunded</p>
          <p className="mt-2 text-3xl font-extrabold text-warning">{formatPrice(refunded)}</p>
        </div>
      </div>

      <div className="hidden overflow-x-auto rounded-box border border-base-300 bg-base-200 sm:block">
        <table className="table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Turf</th>
              <th>Amount</th>
              <th>Transaction ID</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {payments.map((payment) => (
              <tr key={payment._id} className="hover:bg-base-300/40">
                <td className="whitespace-nowrap">{formatDate(payment.createdAt)}</td>
                <td className="font-medium">{payment.turfName}</td>
                <td>{formatPrice(payment.amount)}</td>
                <td className="font-mono text-xs">{payment.transactionId}</td>
                <td><PaymentBadge status={payment.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Cards on mobile */}
      <div className="space-y-3 sm:hidden">
        {payments.map((payment) => (
          <div key={payment._id} className="rounded-box border border-base-300 bg-base-200 p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-semibold">{payment.turfName}</p>
                <p className="text-sm text-base-content/60">{formatDate(payment.createdAt)}</p>
              </div>
              <p className="font-bold text-primary">{formatPrice(payment.amount)}</p>
            </div>
            <div className="mt-3 flex items-center justify-between gap-2">
              <span className="truncate font-mono text-xs text-base-content/60">{payment.transactionId}</span>
              <PaymentBadge status={payment.status} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
