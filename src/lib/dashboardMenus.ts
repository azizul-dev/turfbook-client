import {
  Banknote,
  CalendarCheck,
  ClipboardList,
  LayoutDashboard,
  MapPinned,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { Role } from "@/types";

export interface MenuItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

// Each role sees its own sidebar menu. Add a page here and it shows in the sidebar.
export const dashboardMenus: Record<Role, MenuItem[]> = {
  customer: [
    { label: "Overview", href: "/dashboard/customer", icon: LayoutDashboard },
    { label: "My bookings", href: "/dashboard/customer/bookings", icon: CalendarCheck },
    { label: "Payments", href: "/dashboard/customer/payments", icon: Banknote },
  ],
  owner: [
    { label: "Overview", href: "/dashboard/owner", icon: LayoutDashboard },
    { label: "My turfs", href: "/dashboard/owner/turfs", icon: MapPinned },
    { label: "Booking requests", href: "/dashboard/owner/bookings", icon: ClipboardList },
  ],
  admin: [
    { label: "Overview", href: "/dashboard/admin", icon: LayoutDashboard },
    { label: "Users", href: "/dashboard/admin/users", icon: Users },
    { label: "All bookings", href: "/dashboard/admin/bookings", icon: CalendarCheck },
    { label: "All payments", href: "/dashboard/admin/payments", icon: Banknote },
  ],
};
