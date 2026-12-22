import { Suspense } from "react";
import DashboardShell from "@/components/dashboard/DashboardShell";
import DashboardSkeleton from "@/components/dashboard/DashboardSkeleton";

// Every page under /dashboard/admin gets the sidebar and the admin-only check
export default function AdminLayout({ children }: LayoutProps<"/dashboard/admin">) {
  return (
    <Suspense fallback={<DashboardSkeleton />}>
      <DashboardShell role="admin">{children}</DashboardShell>
    </Suspense>
  );
}
