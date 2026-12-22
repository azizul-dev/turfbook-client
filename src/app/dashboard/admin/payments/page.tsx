import type { Metadata } from "next";
import AllPayments from "@/components/dashboard/admin/AllPayments";

export const metadata: Metadata = { title: "All payments | TurfBook" };

export default function AllPaymentsPage() {
  return <AllPayments />;
}
