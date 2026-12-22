import type { BookingStatus, PaymentStatus } from "@/types";
import { statusBadge } from "@/lib/utils";

// Coloured label for a booking status: pending, paid, approved ...
export function BookingBadge({ status }: { status: BookingStatus }) {
  return <span className={`badge badge-sm badge-soft capitalize ${statusBadge[status]}`}>{status}</span>;
}

const paymentBadge: Record<PaymentStatus | "unpaid", string> = {
  succeeded: "badge-success",
  refunded: "badge-warning",
  unpaid: "badge-ghost",
};

// Coloured label for a payment: succeeded, refunded or unpaid
export function PaymentBadge({ status }: { status: PaymentStatus | "unpaid" }) {
  return <span className={`badge badge-sm badge-outline capitalize ${paymentBadge[status]}`}>{status}</span>;
}
