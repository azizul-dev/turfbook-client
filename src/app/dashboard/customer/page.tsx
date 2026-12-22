import type { Metadata } from "next";
import CustomerOverview from "@/components/dashboard/customer/CustomerOverview";

export const metadata: Metadata = { title: "Dashboard | TurfBook" };

export default function CustomerDashboardPage() {
  return <CustomerOverview />;
}
