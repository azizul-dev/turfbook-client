"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CalendarCheck, LayoutDashboard, LogOut } from "lucide-react";
import { toast } from "sonner";
import type { User } from "@/types";
import useAuth from "@/hooks/useAuth";

// Round photo, or the first letter of the name when there is no photo
export function Avatar({ user, size = 36 }: { user: User; size?: number }) {
  if (user.photo) {
    return (
      <Image
        src={user.photo}
        alt={user.name}
        width={size}
        height={size}
        className="rounded-full ring-2 ring-primary/40"
      />
    );
  }
  return (
    <span
      style={{ width: size, height: size }}
      className="flex items-center justify-center rounded-full bg-primary font-bold text-primary-content"
    >
      {user.name.charAt(0).toUpperCase()}
    </span>
  );
}

// Links every logged-in user gets, in the dropdown and in the mobile menu
export function userLinks(user: User) {
  return [
    { label: "Dashboard", href: `/dashboard/${user.role}`, icon: LayoutDashboard },
    { label: "My bookings", href: `/dashboard/${user.role}/bookings`, icon: CalendarCheck },
  ];
}

// Hook used by the dropdown and the mobile menu: log out, say bye, go home
export function useLogout() {
  const { logout } = useAuth();
  const router = useRouter();
  return async () => {
    await logout();
    toast.success("You are logged out");
    router.push("/");
  };
}

// Desktop: photo button that opens a small menu (daisyUI dropdown)
export default function UserMenu({ user }: { user: User }) {
  const handleLogout = useLogout();

  return (
    <div className="dropdown dropdown-end">
      <button tabIndex={0} className="btn btn-ghost btn-circle" aria-label="Open account menu">
        <Avatar user={user} />
      </button>
      <ul tabIndex={0} className="menu dropdown-content z-50 mt-3 w-60 rounded-box border border-base-300 bg-base-200 p-2 shadow-xl">
        <li className="menu-title">
          <span className="block truncate text-base-content">{user.name}</span>
          <span className="block truncate text-xs font-normal">{user.email}</span>
          <span className="badge badge-primary badge-sm mt-1 capitalize">{user.role}</span>
        </li>
        {userLinks(user).map((link) => (
          <li key={link.href}>
            <Link href={link.href}>
              <link.icon size={16} /> {link.label}
            </Link>
          </li>
        ))}
        <li>
          <button onClick={handleLogout} className="text-error">
            <LogOut size={16} /> Log out
          </button>
        </li>
      </ul>
    </div>
  );
}
