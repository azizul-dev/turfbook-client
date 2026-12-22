import DashboardRedirect from "@/components/dashboard/DashboardRedirect";

// /dashboard on its own: send each user to the dashboard of their role
export default function DashboardPage() {
  return <DashboardRedirect />;
}
