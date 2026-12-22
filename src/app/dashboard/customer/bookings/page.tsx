import type { Metadata } from "next";
import MyBookings from "@/components/dashboard/customer/MyBookings";

export const metadata: Metadata = { title: "My bookings | TurfBook" };

export default function MyBookingsPage() {
  return <MyBookings />;
}
