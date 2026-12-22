import type { Metadata } from "next";
import OwnerOverview from "@/components/dashboard/owner/OwnerOverview";

export const metadata: Metadata = { title: "Owner dashboard | TurfBook" };

export default function OwnerDashboardPage() {
  return <OwnerOverview />;
}
