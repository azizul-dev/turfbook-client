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

// A Date -> "2026-12-28" (in the user's own time zone)
export function toDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

// Today and the next days, e.g. 7 days -> [today, tomorrow, ...]
export function getNextDays(count: number): Date[] {
  return Array.from({ length: count }, (_, index) => {
    const day = new Date();
    day.setDate(day.getDate() + index);
    return day;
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
