"use client";

import { useState } from "react";
import { Check, CircleCheckBig, X } from "lucide-react";
import { toast } from "sonner";
import type { BookingStatus } from "@/types";
import useAuth from "@/hooks/useAuth";
import useData from "@/hooks/useData";
import { getOwnerBookings, isGameOver, ownerActions, updateBookingStatus, type BookingWithPayment } from "@/services/bookings";
import { formatDate, formatHour, formatPrice } from "@/lib/utils";
import EmptyState from "@/components/ui/EmptyState";
import { BookingBadge, PaymentBadge } from "../StatusBadge";
import ConfirmDialog from "../ConfirmDialog";
import LoadError from "../LoadError";

// Tabs: "paid" first, because those wait for the owner
const tabs: { value: "all" | BookingStatus; label: string }[] = [
  { value: "paid", label: "Waiting" },
  { value: "approved", label: "Approved" },
  { value: "pending", label: "Not paid" },
  { value: "completed", label: "Completed" },
  { value: "cancelled", label: "Cancelled" },
  { value: "all", label: "All" },
];

export default function BookingRequests() {
  const { user } = useAuth();
  const userId = user?._id ?? "";
  const { data: bookings, isLoading, error, reload } = useData(() => getOwnerBookings(userId), userId);

  const [tab, setTab] = useState<"all" | BookingStatus>("paid");
  const [workingId, setWorkingId] = useState<string | null>(null); // row whose button is loading
  const [toReject, setToReject] = useState<BookingWithPayment | null>(null);

  async function changeStatus(booking: BookingWithPayment, next: BookingStatus) {
    setWorkingId(booking._id);
    try {
      await updateBookingStatus(booking._id, userId, next);
      const messages: Partial<Record<BookingStatus, string>> = {
        approved: `Approved. ${booking.customerName} will see it in their bookings.`,
        cancelled: "Rejected. The player gets a full refund.",
        completed: "Marked as completed",
      };
      toast.success(messages[next]);
      setToReject(null);
      reload();
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      setWorkingId(null);
    }
  }

  if (!user || isLoading) return <div className="skeleton h-96 w-full" />;
  if (error || !bookings) return <LoadError message={error ?? "Could not load bookings"} onRetry={reload} />;

  const shown = tab === "all" ? bookings : bookings.filter((b) => b.status === tab);

  // The buttons a row gets depend on its status (see ownerActions in services/bookings.ts)
  function Actions({ booking }: { booking: BookingWithPayment }) {
    const allowed = ownerActions[booking.status] ?? [];
    const isWorking = workingId === booking._id;
    if (allowed.length === 0) return <span className="text-xs text-base-content/40">No action</span>;
    return (
      <div className="flex flex-wrap justify-end gap-2">
        {allowed.includes("approved") && (
          <button onClick={() => changeStatus(booking, "approved")} disabled={isWorking} className="btn btn-success btn-xs">
            {isWorking ? <span className="loading loading-spinner loading-xs" /> : <Check size={14} />} Approve
          </button>
        )}
        {allowed.includes("cancelled") && (
          <button onClick={() => setToReject(booking)} disabled={isWorking} className="btn btn-ghost btn-xs text-error">
            <X size={14} /> Reject
          </button>
        )}
        {allowed.includes("completed") && !isGameOver(booking) && (
          <span className="text-xs text-base-content/50">Game not played yet</span>
        )}
        {allowed.includes("completed") && isGameOver(booking) && (
          <button onClick={() => changeStatus(booking, "completed")} disabled={isWorking} className="btn btn-outline btn-xs">
            {isWorking ? <span className="loading loading-spinner loading-xs" /> : <CircleCheckBig size={14} />} Mark completed
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex gap-2 overflow-x-auto pb-1">
        {tabs.map((item) => {
          const count = item.value === "all" ? bookings.length : bookings.filter((b) => b.status === item.value).length;
          return (
            <button
              key={item.value}
              onClick={() => setTab(item.value)}
              className={`btn btn-sm shrink-0 rounded-full ${tab === item.value ? "btn-primary" : "btn-ghost border-base-300"}`}
            >
              {item.label} <span className="opacity-60">{count}</span>
            </button>
          );
        })}
      </div>

      {shown.length === 0 ? (
        <EmptyState title="Nothing here" text={tab === "paid" ? "No requests are waiting. Nice work!" : "No bookings in this list."} />
      ) : (
        <>
          {/* Table on large screens */}
          <div className="hidden overflow-x-auto rounded-box border border-base-300 bg-base-200 lg:block">
            <table className="table">
              <thead>
                <tr>
                  <th>Player</th>
                  <th>Turf</th>
                  <th>Date & time</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th className="text-right">Action</th>
                </tr>
              </thead>
              <tbody>
                {shown.map((booking) => (
                  <tr key={booking._id} className="hover:bg-base-300/40">
                    <td className="font-medium">{booking.customerName}</td>
                    <td>{booking.turfName}</td>
                    <td>
                      {formatDate(booking.date)}
                      <div className="text-xs text-base-content/60">{formatHour(booking.startHour)} – {formatHour(booking.startHour + 1)}</div>
                    </td>
                    <td>{formatPrice(booking.amount)}</td>
                    <td>
                      <div className="flex flex-col items-start gap-1">
                        <BookingBadge status={booking.status} />
                        <PaymentBadge status={booking.paymentStatus} />
                      </div>
                    </td>
                    <td><Actions booking={booking} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Cards on mobile and tablet */}
          <div className="grid gap-3 md:grid-cols-2 lg:hidden">
            {shown.map((booking) => (
              <div key={booking._id} className="rounded-box border border-base-300 bg-base-200 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold">{booking.customerName}</p>
                    <p className="text-sm text-base-content/60">{booking.turfName}</p>
                    <p className="text-sm text-base-content/60">
                      {formatDate(booking.date)} · {formatHour(booking.startHour)}
                    </p>
                  </div>
                  <p className="font-bold text-primary">{formatPrice(booking.amount)}</p>
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <BookingBadge status={booking.status} />
                  <PaymentBadge status={booking.paymentStatus} />
                  <div className="ml-auto">
                    <Actions booking={booking} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      <ConfirmDialog
        open={toReject !== null}
        title="Reject this booking?"
        text={toReject ? `${toReject.customerName} will get ${formatPrice(toReject.amount)} back and the slot opens again.` : ""}
        confirmLabel="Yes, reject"
        isWorking={workingId !== null}
        onConfirm={() => toReject && changeStatus(toReject, "cancelled")}
        onClose={() => setToReject(null)}
      />
    </div>
  );
}
