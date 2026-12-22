"use client";

import { useState } from "react";
import type { BookingStatus } from "@/types";
import useData from "@/hooks/useData";
import { getAllBookings } from "@/services/admin";
import { formatDate, formatHour, formatPrice } from "@/lib/utils";
import EmptyState from "@/components/ui/EmptyState";
import { BookingBadge } from "../StatusBadge";
import LoadError from "../LoadError";

const filters: ("all" | BookingStatus)[] = ["all", "pending", "paid", "approved", "completed", "cancelled"];

// Every booking on the site (read only: owners and players change bookings, the admin watches)
export default function AllBookings() {
  const { data: bookings, isLoading, error, reload } = useData(getAllBookings, "all-bookings");
  const [filter, setFilter] = useState<"all" | BookingStatus>("all");

  if (isLoading) return <div className="skeleton h-96 w-full" />;
  if (error || !bookings) return <LoadError message={error ?? "Could not load bookings"} onRetry={reload} />;

  const shown = filter === "all" ? bookings : bookings.filter((b) => b.status === filter);

  return (
    <div className="space-y-6">
      <div className="flex gap-2 overflow-x-auto pb-1">
        {filters.map((item) => (
          <button
            key={item}
            onClick={() => setFilter(item)}
            className={`btn btn-sm shrink-0 rounded-full capitalize ${filter === item ? "btn-primary" : "btn-ghost border-base-300"}`}
          >
            {item} <span className="opacity-60">{item === "all" ? bookings.length : bookings.filter((b) => b.status === item).length}</span>
          </button>
        ))}
      </div>

      {shown.length === 0 ? (
        <EmptyState title="No bookings" text={`There are no ${filter} bookings.`} />
      ) : (
        <>
          <div className="hidden overflow-x-auto rounded-box border border-base-300 bg-base-200 md:block">
            <table className="table">
              <thead>
                <tr>
                  <th>Player</th>
                  <th>Turf</th>
                  <th>Date & time</th>
                  <th>Amount</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {shown.map((booking) => (
                  <tr key={booking._id} className="hover:bg-base-300/40">
                    <td className="font-medium">{booking.customerName}</td>
                    <td>{booking.turfName}</td>
                    <td className="whitespace-nowrap">
                      {formatDate(booking.date)}
                      <div className="text-xs text-base-content/60">{formatHour(booking.startHour)}</div>
                    </td>
                    <td>{formatPrice(booking.amount)}</td>
                    <td><BookingBadge status={booking.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="space-y-3 md:hidden">
            {shown.map((booking) => (
              <div key={booking._id} className="rounded-box border border-base-300 bg-base-200 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold">{booking.turfName}</p>
                    <p className="text-sm text-base-content/60">{booking.customerName}</p>
                    <p className="text-sm text-base-content/60">{formatDate(booking.date)} · {formatHour(booking.startHour)}</p>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <p className="font-bold text-primary">{formatPrice(booking.amount)}</p>
                    <BookingBadge status={booking.status} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
