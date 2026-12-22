import type { Metadata } from "next";
import EditTurf from "@/components/dashboard/owner/EditTurf";

export const metadata: Metadata = { title: "Edit turf | TurfBook" };

export default function EditTurfPage() {
  return <EditTurf />;
}
