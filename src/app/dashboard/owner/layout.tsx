import { Suspense } from "react";
import DashboardShell from "@/components/dashboard/DashboardShell";
import DashboardSkeleton from "@/components/dashboard/DashboardSkeleton";

// Every page under /dashboard/owner gets the sidebar and the owner-only check
export default function OwnerLayout({ children }: LayoutProps<"/dashboard/owner">) {
  return (
    <Suspense fallback={<DashboardSkeleton />}>
      <DashboardShell role="owner">{children}</DashboardShell>
    </Suspense>
  );
}
