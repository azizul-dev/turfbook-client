// Small helper functions used across the app
import type { BookingStatus } from "@/types";

// 2500 -> "৳2,500"
export function formatPrice(amount: number): string {
  return `৳${amount.toLocaleString("en-US")}`;
}

// 18 -> "6:00 PM"
export function formatHour(hour: number): string {
  const period = hour >= 12 ? "PM" : "AM";
  const twelveHour = hour % 12 === 0 ? 12 : hour % 12;
  return `${twelveHour}:00 ${period}`;
}

// "2026-12-28" -> "Dec 28, 2026"
export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

// Which daisyUI badge color each booking status uses
export const statusBadge: Record<BookingStatus, string> = {
  pending: "badge-warning",
  paid: "badge-info",
  approved: "badge-success",
  completed: "badge-neutral",
  cancelled: "badge-error",
};
