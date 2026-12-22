import type { Metadata } from "next";
import MyPayments from "@/components/dashboard/customer/MyPayments";

export const metadata: Metadata = { title: "Payments | TurfBook" };

export default function MyPaymentsPage() {
  return <MyPayments />;
}
