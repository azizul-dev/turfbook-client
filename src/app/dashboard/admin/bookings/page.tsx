import type { Metadata } from "next";
import AllBookings from "@/components/dashboard/admin/AllBookings";

export const metadata: Metadata = { title: "All bookings | TurfBook" };

export default function AllBookingsPage() {
  return <AllBookings />;
}
