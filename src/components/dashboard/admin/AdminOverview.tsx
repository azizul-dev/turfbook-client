"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, CalendarCheck, MapPinned, Users, Wallet } from "lucide-react";
import useData from "@/hooks/useData";
import { getAdminStats } from "@/services/admin";
import { formatDate, formatPrice } from "@/lib/utils";
import { Avatar } from "@/components/layout/UserMenu";
import StatCard from "../StatCard";
import LoadError from "../LoadError";
import DashboardSkeleton from "../DashboardSkeleton";

export default function AdminOverview() {
  const { data: stats, isLoading, error, reload } = useData(getAdminStats, "admin-stats");

  if (isLoading) return <DashboardSkeleton />;
  if (error || !stats) return <LoadError message={error ?? "Could not load stats"} onRetry={reload} />;

  const cards = [
    { icon: Users, label: "Users", value: stats.users, hint: `${stats.owners} turf owners` },
    { icon: MapPinned, label: "Turfs", value: stats.turfs, hint: "Listed on the site" },
    { icon: CalendarCheck, label: "Bookings", value: stats.bookings, hint: "All time" },
    { icon: Wallet, label: "Revenue", value: formatPrice(stats.revenue), hint: `${formatPrice(stats.refunded)} refunded` },
  ];
  const maxCount = Math.max(...stats.bookingsByStatus.map((item) => item.count), 1);

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-extrabold sm:text-3xl">Site overview</h2>
        <p className="mt-1 text-base-content/60">Everything happening on TurfBook.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card, index) => (
          <StatCard key={card.label} {...card} index={index} />
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-5">
        {/* Bookings by status: vertical bars */}
        <div className="rounded-box border border-base-300 bg-base-200 p-6 xl:col-span-3">
          <h3 className="text-lg font-bold">Bookings by status</h3>
          <p className="text-sm text-base-content/60">Where every booking is in the flow</p>
          <div className="mt-6 flex items-end gap-2 sm:gap-6">
            {stats.bookingsByStatus.map((item, index) => (
              <div key={item.status} className="flex min-w-0 flex-1 flex-col items-center gap-2">
                <span className="text-sm font-bold">{item.count}</span>
                {/* Fixed-height box; the bar inside grows to its share of the tallest bar */}
                <div className="flex h-40 w-full items-end justify-center">
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${(item.count / maxCount) * 100}%` }}
                    transition={{ delay: 0.2 + index * 0.1, duration: 0.7, ease: "easeOut" }}
                    className="w-full max-w-16 rounded-t-lg bg-linear-to-t from-primary/40 to-primary"
                  />
                </div>
                <span className="w-full truncate text-center text-xs capitalize text-base-content/70">{item.status}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Newest users */}
        <div className="rounded-box border border-base-300 bg-base-200 p-6 xl:col-span-2">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold">Newest users</h3>
            <Link href="/dashboard/admin/users" className="btn btn-ghost btn-sm text-primary">
              Manage <ArrowRight size={16} />
            </Link>
          </div>
          <ul className="mt-4 divide-y divide-base-300">
            {stats.newestUsers.map((user) => (
              <li key={user._id} className="flex items-center gap-3 py-3">
                <Avatar user={user} size={36} />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">{user.name}</p>
                  <p className="text-xs text-base-content/60">Joined {formatDate(user.createdAt)}</p>
                </div>
                <span className="badge badge-sm badge-outline capitalize">{user.role}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
