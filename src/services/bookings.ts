// Every booking call to the server lives here. Right now it uses demo data.
import { bookings } from "@/data/bookings";

// A booked slot: which day and which hour
export interface BookedSlot {
  date: string; // "2026-12-24"
  startHour: number; // 19 = 7 PM
}

// Every slot of a turf that is already taken.
// A cancelled booking frees its slot again, so we leave those out.
// (The server will check this again before saving a booking: that is the "no double booking" rule.)
export async function getBookedSlots(turfId: string): Promise<BookedSlot[]> {
  return bookings
    .filter((booking) => booking.turfId === turfId && booking.status !== "cancelled")
    .map((booking) => ({ date: booking.date, startHour: booking.startHour }));
}
