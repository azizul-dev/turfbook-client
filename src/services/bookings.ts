// Every booking and payment call to the server lives here.
import { api } from "@/lib/api";
import { getTurfById } from "@/services/turfs";
import type { Booking, BookingStatus, Payment, PaymentStatus } from "@/types";

// A booked slot: which day and which hour
export interface BookedSlot {
  date: string; // "2026-12-24"
  startHour: number; // 19 = 7 PM
}

export interface SlotRequest {
  turfId: string;
  date: string;
  startHour: number;
}

// GET /api/turfs/:id/booked-slots -> slots already taken (cancelled ones are free again)
export async function getBookedSlots(turfId: string): Promise<BookedSlot[]> {
  const { slots } = await api<{ slots: BookedSlot[] }>(`/turfs/${turfId}/booked-slots`);
  return slots;
}

// Today's date and hour in Dhaka, where all turfs are
function nowInDhaka() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Dhaka",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const get = (type: string) => parts.find((part) => part.type === type)?.value ?? "";
  return { today: `${get("year")}-${get("month")}-${get("day")}`, hour: Number(get("hour")) };
}

// Can this slot be booked? Returns an error message, or null when everything is fine.
// Used by the checkout page to show a friendly message early.
// The server runs the same checks again when "Pay" is pressed, so this is only for the user.
export async function checkSlot({ turfId, date, startHour }: SlotRequest): Promise<string | null> {
  const turf = await getTurfById(turfId);
  if (!turf) return "This turf does not exist.";

  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(startHour)) {
    return "The booking link is not complete. Please choose a slot again.";
  }
  if (startHour < turf.openHour || startHour >= turf.closeHour) {
    return "The turf is closed at that time.";
  }

  const { today, hour } = nowInDhaka();
  if (date < today || (date === today && startHour <= hour)) {
    return "This time has already passed.";
  }

  const booked = await getBookedSlots(turfId);
  if (booked.some((slot) => slot.date === date && slot.startHour === startHour)) {
    return "Sorry, someone has already booked this slot.";
  }
  return null;
}

// POST /api/payments/checkout
// The server checks the slot, holds it for 30 minutes and creates a Stripe Checkout page.
// We send the user to that page. After paying, Stripe sends them to /payment/success?session_id=...
export async function startCheckout(request: SlotRequest): Promise<{ url: string }> {
  return api<{ url: string }>("/payments/checkout", { method: "POST", body: request });
}

// POST /api/payments/verify
// The success page calls this. The server asks Stripe "was this really paid?"
// and only then marks the booking as "paid".
export async function verifyPayment(sessionId: string): Promise<{ booking: Booking; payment: Payment }> {
  return api("/payments/verify", { method: "POST", body: { sessionId } });
}

// ---------- Customer dashboard ----------

// A booking plus its payment status, for the booking history table
export interface BookingWithPayment extends Booking {
  paymentStatus: PaymentStatus | "unpaid";
}

// GET /api/bookings/my  (the server reads the user from the cookie, not from the browser)
export async function getMyBookings(): Promise<BookingWithPayment[]> {
  const { bookings } = await api<{ bookings: BookingWithPayment[] }>("/bookings/my");
  return bookings;
}

// GET /api/payments/my
export async function getMyPayments(): Promise<Payment[]> {
  const { payments } = await api<{ payments: Payment[] }>("/payments/my");
  return payments;
}

// PATCH /api/bookings/:id/cancel
// Business rule (checked on the server): only your own booking, only while "pending" or "paid",
// and before the game starts. A paid booking is refunded through Stripe.
export async function cancelBooking(bookingId: string): Promise<Booking> {
  const { booking } = await api<{ booking: Booking }>(`/bookings/${bookingId}/cancel`, { method: "PATCH" });
  return booking;
}

// Show the Cancel button? (The server decides for real.)
export function canCancel(booking: Booking): boolean {
  return (booking.status === "pending" || booking.status === "paid") && !hasStarted(booking);
}

// ---------- Owner: booking requests ----------

// GET /api/bookings/owner -> bookings made on my turfs
export async function getOwnerBookings(): Promise<BookingWithPayment[]> {
  const { bookings } = await api<{ bookings: BookingWithPayment[] }>("/bookings/owner");
  return bookings;
}

// The status flow. An owner can only move a booking along these arrows:
//   paid -> approved      (accept the request)
//   paid -> cancelled     (reject it, the player gets a refund)
//   approved -> completed (the game is over)
// The server has the same rules. This copy only decides which buttons to show.
export const ownerActions: Partial<Record<BookingStatus, BookingStatus[]>> = {
  paid: ["approved", "cancelled"],
  approved: ["completed"],
};

// Has the hour of this booking started / ended? (Dhaka time)
function hasStarted(booking: Booking): boolean {
  const { today, hour } = nowInDhaka();
  return booking.date < today || (booking.date === today && booking.startHour <= hour);
}

export function isGameOver(booking: Booking): boolean {
  const { today, hour } = nowInDhaka();
  return booking.date < today || (booking.date === today && booking.startHour + 1 <= hour);
}

// PATCH /api/bookings/:id/status  (the server checks the turf belongs to this owner)
export async function updateBookingStatus(bookingId: string, next: BookingStatus): Promise<void> {
  await api(`/bookings/${bookingId}/status`, { method: "PATCH", body: { status: next } });
}

// Numbers for the owner overview
export interface OwnerStats {
  turfCount: number;
  totalBookings: number;
  waitingApproval: number;
  income: number;
  incomeByTurf: { name: string; income: number }[];
}

// GET /api/bookings/owner/stats
export async function getOwnerStats(): Promise<OwnerStats> {
  return api<OwnerStats>("/bookings/owner/stats");
}
