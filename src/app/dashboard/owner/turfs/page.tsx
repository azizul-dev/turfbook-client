import type { Metadata } from "next";
import MyTurfs from "@/components/dashboard/owner/MyTurfs";

export const metadata: Metadata = { title: "My turfs | TurfBook" };

export default function MyTurfsPage() {
  return <MyTurfs />;
}
