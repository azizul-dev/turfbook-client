// Every booking call to the server lives here. Right now it uses demo data.
import { bookings } from "@/data/bookings";
import { turfs } from "@/data/turfs";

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
