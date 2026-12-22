import type { Metadata } from "next";
import ManageUsers from "@/components/dashboard/admin/ManageUsers";

export const metadata: Metadata = { title: "Users | TurfBook" };

export default function ManageUsersPage() {
  return <ManageUsers />;
}
