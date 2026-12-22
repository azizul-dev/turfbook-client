"use client";

import useData from "@/hooks/useData";
import { getAllPayments } from "@/services/admin";
import { formatDate, formatPrice } from "@/lib/utils";
import EmptyState from "@/components/ui/EmptyState";
import { PaymentBadge } from "../StatusBadge";
import LoadError from "../LoadError";

// Every payment on the site (task: "admin sees all payments")
export default function AllPayments() {
  const { data: payments, isLoading, error, reload } = useData(getAllPayments, "all-payments");

  if (isLoading) return <div className="skeleton h-96 w-full" />;
  if (error || !payments) return <LoadError message={error ?? "Could not load payments"} onRetry={reload} />;
  if (payments.length === 0) return <EmptyState title="No payments yet" text="Payments will show here." />;

  const total = (status: "succeeded" | "refunded") =>
    payments.filter((p) => p.status === status).reduce((sum, p) => sum + p.amount, 0);

  const summary = [
    { label: "Payments", value: String(payments.length), color: "" },
    { label: "Received", value: formatPrice(total("succeeded")), color: "text-primary" },
    { label: "Refunded", value: formatPrice(total("refunded")), color: "text-warning" },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-3 gap-3 sm:gap-4">
        {summary.map((item) => (
          <div key={item.label} className="rounded-box border border-base-300 bg-base-200 p-4 sm:p-5">
            <p className="text-xs text-base-content/60 sm:text-sm">{item.label}</p>
            <p className={`mt-2 text-lg font-extrabold sm:text-3xl ${item.color}`}>{item.value}</p>
          </div>
        ))}
      </div>

      <div className="hidden overflow-x-auto rounded-box border border-base-300 bg-base-200 md:block">
        <table className="table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Player</th>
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
                <td className="font-medium">{payment.customerName}</td>
                <td>{payment.turfName}</td>
                <td>{formatPrice(payment.amount)}</td>
                <td className="font-mono text-xs">{payment.transactionId}</td>
                <td><PaymentBadge status={payment.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="space-y-3 md:hidden">
        {payments.map((payment) => (
          <div key={payment._id} className="rounded-box border border-base-300 bg-base-200 p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-semibold">{payment.customerName}</p>
                <p className="text-sm text-base-content/60">{payment.turfName} · {formatDate(payment.createdAt)}</p>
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
