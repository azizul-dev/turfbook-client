"use client";

import Link from "next/link";
import { ArrowRight, BellRing, CalendarCheck, MapPinned, Plus, Wallet } from "lucide-react";
import useAuth from "@/hooks/useAuth";
import useData from "@/hooks/useData";
import { getOwnerStats } from "@/services/bookings";
import { formatPrice } from "@/lib/utils";
import StatCard from "../StatCard";
import LoadError from "../LoadError";
import DashboardSkeleton from "../DashboardSkeleton";
import IncomeChart from "./IncomeChart";

export default function OwnerOverview() {
  const { user } = useAuth();
  const userId = user?._id ?? "";
  const { data: stats, isLoading, error, reload } = useData(() => getOwnerStats(userId), userId);

  if (!user || isLoading) return <DashboardSkeleton />;
  if (error || !stats) return <LoadError message={error ?? "Could not load your stats"} onRetry={reload} />;

  const cards = [
    { icon: MapPinned, label: "My turfs", value: stats.turfCount, hint: "Listed on TurfBook" },
    { icon: CalendarCheck, label: "Bookings", value: stats.totalBookings, hint: "Not counting cancelled" },
    { icon: BellRing, label: "Waiting for you", value: stats.waitingApproval, hint: "Paid, need approval" },
    { icon: Wallet, label: "Income", value: formatPrice(stats.income), hint: "Refunds not counted" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold sm:text-3xl">Hi, {user.name.split(" ")[0]} 👋</h2>
          <p className="mt-1 text-base-content/60">Here is how your turfs are doing.</p>
        </div>
        <Link href="/dashboard/owner/turfs/new" className="btn btn-primary">
          <Plus size={18} /> Add a turf
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card, index) => (
          <StatCard key={card.label} {...card} index={index} />
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-5">
        <div className="rounded-box border border-base-300 bg-base-200 p-6 xl:col-span-3">
          <h3 className="text-lg font-bold">Income by turf</h3>
          <p className="mb-6 text-sm text-base-content/60">Money from paid bookings</p>
          {stats.incomeByTurf.length > 0 ? (
            <IncomeChart data={stats.incomeByTurf} />
          ) : (
            <p className="text-base-content/60">Add a turf to start earning.</p>
          )}
        </div>

        <div className="flex flex-col rounded-box border border-primary/30 bg-linear-to-br from-primary/15 to-base-200 p-6 xl:col-span-2">
          <BellRing className="text-primary" />
          <h3 className="mt-4 text-xl font-bold">
            {stats.waitingApproval > 0
              ? `${stats.waitingApproval} booking${stats.waitingApproval > 1 ? "s" : ""} waiting`
              : "All caught up"}
          </h3>
          <p className="mt-2 text-base-content/70">
            {stats.waitingApproval > 0
              ? "Players have paid. Approve or reject their requests."
              : "No new requests right now."}
          </p>
          <Link href="/dashboard/owner/bookings" className="btn btn-primary btn-sm mt-auto w-fit">
            Open requests <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
}
