"use client"; // reads the logged-in user and the current URL

import { useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion } from "motion/react";
import { ArrowLeft, LogOut, Menu, ShieldX } from "lucide-react";
import type { Role } from "@/types";
import useAuth from "@/hooks/useAuth";
import { dashboardMenus } from "@/lib/dashboardMenus";
import Logo from "@/components/layout/Logo";
import { Avatar, useLogout } from "@/components/layout/UserMenu";

// The frame around every dashboard page: sidebar on the left, page on the right.
// It also checks the role: a customer can't open /dashboard/admin.
// (The backend checks the role again on every API call with verifyRole.)
export default function DashboardShell({ role, children }: { role: Role; children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, isReady } = useAuth();
  const handleLogout = useLogout();

  // Not logged in: go to login, then come back here
  useEffect(() => {
    if (isReady && !user) router.replace(`/login?redirect=${encodeURIComponent(pathname)}`);
  }, [isReady, user, pathname, router]);

  const menu = dashboardMenus[role];
  // A link is active on its own page and on pages inside it (/turfs/new is inside /turfs).
  // The first link (Overview) only matches exactly, or it would match every page.
  const isActiveLink = (href: string) =>
    pathname === href || (href !== menu[0].href && pathname.startsWith(`${href}/`));
  const pageTitle = menu.find((item) => isActiveLink(item.href))?.label ?? "Dashboard";

  // Closes the mobile drawer after a link is clicked
  function closeDrawer() {
    const checkbox = document.getElementById("dashboard-drawer") as HTMLInputElement | null;
    if (checkbox) checkbox.checked = false;
  }

  // daisyUI drawer: sidebar always open on large screens, slides in on mobile
  return (
    <div className="drawer min-h-screen lg:drawer-open">
      <input id="dashboard-drawer" type="checkbox" className="drawer-toggle" />

      <div className="drawer-content flex min-w-0 flex-col">
        {/* Top bar */}
        <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-base-300 bg-base-100/85 px-4 backdrop-blur-md sm:px-6">
          <label htmlFor="dashboard-drawer" className="btn btn-ghost btn-square lg:hidden" aria-label="Open menu">
            <Menu size={22} />
          </label>
          <h1 className="text-lg font-bold">{pageTitle}</h1>
          <Link href="/" className="btn btn-ghost btn-sm ml-auto">
            <ArrowLeft size={16} /> <span className="hidden sm:inline">Back to site</span>
          </Link>
        </header>

        {/* Page */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          {/* Wrong role: block. Otherwise always render the page; each page shows a skeleton until the user is known. */}
          {user && user.role !== role ? <AccessDenied ownRole={user.role} /> : children}
        </main>
      </div>

      {/* Sidebar */}
      <div className="drawer-side z-40">
        <label htmlFor="dashboard-drawer" className="drawer-overlay" aria-label="Close menu" />
        <aside className="flex min-h-full w-72 flex-col border-r border-base-300 bg-base-200 p-4">
          <div className="px-2 py-2">
            <Logo />
          </div>

          {user && (
            <div className="mt-6 flex items-center gap-3 rounded-box bg-base-100 p-3">
              <Avatar user={user} size={42} />
              <div className="min-w-0">
                <p className="truncate font-semibold">{user.name}</p>
                <span className="badge badge-primary badge-sm capitalize">{user.role}</span>
              </div>
            </div>
          )}

          <ul className="mt-6 flex flex-col gap-1">
            {menu.map((item) => {
              const isActive = isActiveLink(item.href);
              return (
                <li key={item.href} className="relative">
                  {/* Green bar that slides to the active link */}
                  {isActive && (
                    <motion.span
                      layoutId="sidebar-active"
                      className="absolute inset-0 rounded-xl bg-primary/15"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                  <Link
                    href={item.href}
                    onClick={closeDrawer}
                    className={`relative flex items-center gap-3 rounded-xl px-4 py-3 font-medium transition-colors ${
                      isActive ? "text-primary" : "text-base-content/70 hover:text-base-content"
                    }`}
                  >
                    <item.icon size={19} /> {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <button onClick={handleLogout} className="btn btn-ghost mt-auto justify-start text-error">
            <LogOut size={18} /> Log out
          </button>
        </aside>
      </div>
    </div>
  );
}

// Shown when the logged-in role does not match this dashboard
function AccessDenied({ ownRole }: { ownRole: Role }) {
  return (
    <div className="mx-auto mt-10 flex max-w-md flex-col items-center rounded-box border border-error/30 bg-error/5 px-6 py-14 text-center">
      <span className="flex size-16 items-center justify-center rounded-full bg-error/15 text-error">
        <ShieldX size={30} />
      </span>
      <h2 className="mt-5 text-2xl font-bold">Access denied</h2>
      <p className="mt-2 text-base-content/70">This page is not for your role.</p>
      <Link href={`/dashboard/${ownRole}`} className="btn btn-primary mt-6">
        Go to my dashboard
      </Link>
    </div>
  );
}
