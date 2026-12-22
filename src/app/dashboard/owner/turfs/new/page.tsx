import type { Metadata } from "next";
import TurfForm from "@/components/dashboard/owner/TurfForm";

export const metadata: Metadata = { title: "Add a turf | TurfBook" };

export default function NewTurfPage() {
  return <TurfForm />;
}
