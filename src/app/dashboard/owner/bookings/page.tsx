import type { Metadata } from "next";
import BookingRequests from "@/components/dashboard/owner/BookingRequests";

export const metadata: Metadata = { title: "Booking requests | TurfBook" };

export default function BookingRequestsPage() {
  return <BookingRequests />;
}
