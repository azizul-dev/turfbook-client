// Every booking call to the server lives here. Right now it uses demo data.
import { bookings, payments } from "@/data/bookings";
import { turfs } from "@/data/turfs";
import type { Booking, Payment, PaymentStatus } from "@/types";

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

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Every slot of a turf that is already taken.
// A cancelled booking frees its slot again, so we leave those out.
// (The server will check this again before saving a booking: that is the "no double booking" rule.)
export async function getBookedSlots(turfId: string): Promise<BookedSlot[]> {
  return bookings
    .filter((booking) => booking.turfId === turfId && booking.status !== "cancelled")
    .map((booking) => ({ date: booking.date, startHour: booking.startHour }));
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
// The backend runs the same checks before it saves a booking.
export async function checkSlot({ turfId, date, startHour }: SlotRequest): Promise<string | null> {
  const turf = turfs.find((t) => t._id === turfId);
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

// Start the payment.
// Real version: the backend checks the slot, creates a Stripe Checkout session and returns its url.
// The user pays on Stripe's page, Stripe sends them back to /payment/success?session_id=...,
// and the backend asks Stripe "was this really paid?" before it saves the booking as "paid".
export async function startCheckout(request: SlotRequest): Promise<{ url: string }> {
  await wait(1500);
  const error = await checkSlot(request);
  if (error) throw new Error(error);

  // Demo: skip Stripe and go straight to the success page with a fake transaction id
  const params = new URLSearchParams({
    turf: request.turfId,
    date: request.date,
    hour: String(request.startHour),
    tx: `pi_demo_${Date.now()}`,
  });
  return { url: `/payment/success?${params.toString()}` };
}

// ---------- Customer dashboard ----------

// A booking plus its payment status, for the booking history table
export interface BookingWithPayment extends Booking {
  paymentStatus: PaymentStatus | "unpaid";
}

function paymentOf(bookingId: string): Payment | undefined {
  return payments.find((payment) => payment.bookingId === bookingId);
}

// The user's own bookings, newest date first.
// Real API: GET /bookings/my  (the server reads the user id from the JWT, not from the browser)
export async function getMyBookings(customerId: string): Promise<BookingWithPayment[]> {
  await wait(600);
  return bookings
    .filter((booking) => booking.customerId === customerId)
    .map((booking): BookingWithPayment => ({ ...booking, paymentStatus: paymentOf(booking._id)?.status ?? "unpaid" }))
    .sort((a, b) => b.date.localeCompare(a.date) || b.startHour - a.startHour);
}

// The user's own payments, newest first
export async function getMyPayments(customerId: string): Promise<Payment[]> {
  await wait(600);
  const myBookingIds = bookings.filter((b) => b.customerId === customerId).map((b) => b._id);
  return payments
    .filter((payment) => myBookingIds.includes(payment.bookingId))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

// Business rule: only your own booking, and only while it is "pending" or "paid".
// After the owner approves it, it can't be cancelled here. A paid booking gets a refund.
// Real API: PATCH /bookings/:id/cancel
export async function cancelBooking(bookingId: string, customerId: string): Promise<void> {
  await wait(800);
  const booking = bookings.find((b) => b._id === bookingId);
  if (!booking || booking.customerId !== customerId) throw new Error("Booking not found");
  if (booking.status !== "pending" && booking.status !== "paid") {
    throw new Error(`A ${booking.status} booking can't be cancelled`);
  }
  const payment = paymentOf(bookingId);
  if (payment) payment.status = "refunded";
  booking.status = "cancelled"; // demo: changes the data in memory until the page reloads
}

export function canCancel(booking: Booking): boolean {
  return booking.status === "pending" || booking.status === "paid";
}
