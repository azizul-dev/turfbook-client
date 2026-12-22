import { Suspense } from "react";
import DashboardShell from "@/components/dashboard/DashboardShell";
import DashboardSkeleton from "@/components/dashboard/DashboardSkeleton";

// Every page under /dashboard/customer gets the sidebar and the customer-only check
export default function CustomerLayout({ children }: LayoutProps<"/dashboard/customer">) {
  return (
    <Suspense fallback={<DashboardSkeleton />}>
      <DashboardShell role="customer">{children}</DashboardShell>
    </Suspense>
  );
}
