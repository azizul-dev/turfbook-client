"use client";

import Link from "next/link";
import { ArrowRight, CalendarCheck, CalendarClock, Trophy, Wallet } from "lucide-react";
import useAuth from "@/hooks/useAuth";
import useData from "@/hooks/useData";
import { getMyBookings, getMyPayments } from "@/services/bookings";
import { formatDate, formatHour, formatPrice, toDateKey } from "@/lib/utils";
import StatCard from "../StatCard";
import LoadError from "../LoadError";
import DashboardSkeleton from "../DashboardSkeleton";
import { BookingBadge } from "../StatusBadge";
import EmptyState from "@/components/ui/EmptyState";

export default function CustomerOverview() {
  const { user } = useAuth();
  const userId = user?._id ?? "";

  // Bookings and payments load together
  const { data, isLoading, error, reload } = useData(
    () => Promise.all([getMyBookings(), getMyPayments()]),
    userId,
  );

  if (!user || isLoading) return <DashboardSkeleton />;
  if (error || !data) return <LoadError message={error ?? "Could not load your data"} onRetry={reload} />;

  const [bookings, payments] = data;
  const today = toDateKey(new Date());

  // Work out the numbers for the cards
  const upcoming = bookings
    .filter((b) => b.date >= today && (b.status === "paid" || b.status === "approved")) // unpaid holds are not games yet
    .sort((a, b) => a.date.localeCompare(b.date) || a.startHour - b.startHour);
  const completed = bookings.filter((b) => b.status === "completed").length;
  const totalSpent = payments.filter((p) => p.status === "succeeded").reduce((sum, p) => sum + p.amount, 0);
  const nextGame = upcoming[0];

  const stats = [
    { icon: CalendarCheck, label: "Total bookings", value: bookings.length, hint: "All time" },
    { icon: CalendarClock, label: "Upcoming", value: upcoming.length, hint: "Games still to play" },
    { icon: Trophy, label: "Games played", value: completed, hint: "Completed bookings" },
    { icon: Wallet, label: "Total spent", value: formatPrice(totalSpent), hint: "Refunds not counted" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-extrabold sm:text-3xl">Hi, {user.name.split(" ")[0]} 👋</h2>
        <p className="mt-1 text-base-content/60">Here is how your games are going.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat, index) => (
          <StatCard key={stat.label} {...stat} index={index} />
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-5">
        {/* Next game */}
        <div className="rounded-box border border-primary/30 bg-linear-to-br from-primary/15 to-base-200 p-6 xl:col-span-2">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">Next game</p>
          {nextGame ? (
            <>
              <h3 className="mt-3 text-2xl font-bold">{nextGame.turfName}</h3>
              <p className="mt-2 text-base-content/70">
                {formatDate(nextGame.date)} · {formatHour(nextGame.startHour)} – {formatHour(nextGame.startHour + 1)}
              </p>
              <div className="mt-4">
                <BookingBadge status={nextGame.status} />
              </div>
              {nextGame.status === "pending" && (
                <p className="mt-3 text-sm text-warning">Not paid yet. Unpaid bookings don&apos;t hold the slot.</p>
              )}
            </>
          ) : (
            <>
              <p className="mt-3 text-base-content/70">No games booked. Time to find a pitch!</p>
              <Link href="/turfs" className="btn btn-primary btn-sm mt-4">
                Find a turf
              </Link>
            </>
          )}
        </div>

        {/* Recent bookings */}
        <div className="rounded-box border border-base-300 bg-base-200 p-6 xl:col-span-3">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold">Recent bookings</h3>
            <Link href="/dashboard/customer/bookings" className="btn btn-ghost btn-sm text-primary">
              View all <ArrowRight size={16} />
            </Link>
          </div>
          {bookings.length === 0 ? (
            <div className="mt-4">
              <EmptyState title="No bookings yet" text="Your bookings will show here." actionLabel="Find a turf" actionHref="/turfs" />
            </div>
          ) : (
            <ul className="mt-4 divide-y divide-base-300">
              {bookings.slice(0, 4).map((booking) => (
                <li key={booking._id} className="flex items-center justify-between gap-3 py-3">
                  <div className="min-w-0">
                    <p className="truncate font-medium">{booking.turfName}</p>
                    <p className="text-sm text-base-content/60">
                      {formatDate(booking.date)} · {formatHour(booking.startHour)}
                    </p>
                  </div>
                  <BookingBadge status={booking.status} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
