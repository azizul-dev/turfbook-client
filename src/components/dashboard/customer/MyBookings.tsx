"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { toast } from "sonner";
import type { BookingStatus } from "@/types";
import useAuth from "@/hooks/useAuth";
import useData from "@/hooks/useData";
import { cancelBooking, canCancel, getMyBookings, type BookingWithPayment } from "@/services/bookings";
import { formatDate, formatHour, formatPrice } from "@/lib/utils";
import EmptyState from "@/components/ui/EmptyState";
import { BookingBadge, PaymentBadge } from "../StatusBadge";
import ConfirmDialog from "../ConfirmDialog";
import LoadError from "../LoadError";

const filters: ("all" | BookingStatus)[] = ["all", "pending", "paid", "approved", "completed", "cancelled"];

export default function MyBookings() {
  const { user } = useAuth();
  const userId = user?._id ?? "";
  const { data: bookings, isLoading, error, reload } = useData(() => getMyBookings(userId), userId);

  const [filter, setFilter] = useState<"all" | BookingStatus>("all");
  const [toCancel, setToCancel] = useState<BookingWithPayment | null>(null); // booking in the pop-up
  const [isCancelling, setIsCancelling] = useState(false);

  async function handleCancel() {
    if (!toCancel) return;
    setIsCancelling(true);
    try {
      await cancelBooking(toCancel._id, userId);
      toast.success(toCancel.paymentStatus === "succeeded" ? "Booking cancelled. Your refund is on the way." : "Booking cancelled");
      setToCancel(null);
      reload();
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      setIsCancelling(false);
    }
  }

  if (!user || isLoading) return <div className="skeleton h-96 w-full" />;
  if (error || !bookings) return <LoadError message={error ?? "Could not load bookings"} onRetry={reload} />;

  const shown = filter === "all" ? bookings : bookings.filter((b) => b.status === filter);

  return (
    <div className="space-y-6">
      {/* Status filter */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {filters.map((item) => {
          const count = item === "all" ? bookings.length : bookings.filter((b) => b.status === item).length;
          return (
            <button
              key={item}
              onClick={() => setFilter(item)}
              className={`btn btn-sm shrink-0 rounded-full capitalize ${filter === item ? "btn-primary" : "btn-ghost border-base-300"}`}
            >
              {item} <span className="opacity-60">{count}</span>
            </button>
          );
        })}
      </div>

      {shown.length === 0 ? (
        <EmptyState
          title="No bookings here"
          text={filter === "all" ? "Book your first game to see it here." : `You have no ${filter} bookings.`}
          actionLabel="Find a turf"
          actionHref="/turfs"
        />
      ) : (
        <>
          {/* Table on tablet and up */}
          <div className="hidden overflow-x-auto rounded-box border border-base-300 bg-base-200 md:block">
            <table className="table">
              <thead>
                <tr>
                  <th>Turf</th>
                  <th>Date & time</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Payment</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {shown.map((booking) => (
                  <tr key={booking._id} className="hover:bg-base-300/40">
                    <td className="font-medium">{booking.turfName}</td>
                    <td>
                      {formatDate(booking.date)}
                      <div className="text-xs text-base-content/60">{formatHour(booking.startHour)} – {formatHour(booking.startHour + 1)}</div>
                    </td>
                    <td>{formatPrice(booking.amount)}</td>
                    <td><BookingBadge status={booking.status} /></td>
                    <td><PaymentBadge status={booking.paymentStatus} /></td>
                    <td className="text-right">
                      {canCancel(booking) && (
                        <button onClick={() => setToCancel(booking)} className="btn btn-ghost btn-xs text-error">
                          <X size={14} /> Cancel
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Cards on mobile */}
          <div className="space-y-3 md:hidden">
            {shown.map((booking) => (
              <div key={booking._id} className="rounded-box border border-base-300 bg-base-200 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold">{booking.turfName}</p>
                    <p className="text-sm text-base-content/60">
                      {formatDate(booking.date)} · {formatHour(booking.startHour)}
                    </p>
                  </div>
                  <p className="font-bold text-primary">{formatPrice(booking.amount)}</p>
                </div>
                <div className="mt-3 flex items-center gap-2">
                  <BookingBadge status={booking.status} />
                  <PaymentBadge status={booking.paymentStatus} />
                  {canCancel(booking) && (
                    <button onClick={() => setToCancel(booking)} className="btn btn-ghost btn-xs ml-auto text-error">
                      <X size={14} /> Cancel
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      <ConfirmDialog
        open={toCancel !== null}
        title="Cancel this booking?"
        text={
          toCancel
            ? `${toCancel.turfName}, ${formatDate(toCancel.date)} at ${formatHour(toCancel.startHour)}.` +
              (toCancel.paymentStatus === "succeeded" ? ` You will get ${formatPrice(toCancel.amount)} back.` : "")
            : ""
        }
        confirmLabel="Yes, cancel"
        isWorking={isCancelling}
        onConfirm={handleCancel}
        onClose={() => setToCancel(null)}
      />
    </div>
  );
}
