"use client"; // bars grow when they scroll into view

import { motion } from "motion/react";
import { CalendarCheck, Check, TrendingUp, Wallet, X } from "lucide-react";

// A small picture of the owner dashboard, made with real HTML (not an image).
// The numbers are sample numbers, only to show what an owner will see.
const stats = [
  { icon: CalendarCheck, label: "Bookings", value: "128" },
  { icon: Wallet, label: "Earned", value: "৳3.2L" },
  { icon: TrendingUp, label: "Slots filled", value: "78%" },
];

// Bookings per day, Saturday to Friday (height of each bar in %)
const week = [
  { day: "Sat", value: 55 },
  { day: "Sun", value: 40 },
  { day: "Mon", value: 65 },
  { day: "Tue", value: 50 },
  { day: "Wed", value: 75 },
  { day: "Thu", value: 90 },
  { day: "Fri", value: 100 },
];

export default function OwnerDashboardPreview() {
  return (
    <div className="rounded-box border border-base-300 bg-base-200 p-5 shadow-2xl shadow-primary/10">
      {/* Top bar like a real app window */}
      <div className="flex items-center justify-between border-b border-base-300 pb-4">
        <div className="flex items-center gap-2">
          <span className="size-3 rounded-full bg-error" />
          <span className="size-3 rounded-full bg-warning" />
          <span className="size-3 rounded-full bg-success" />
        </div>
        <p className="text-sm font-semibold text-base-content/70">Owner dashboard</p>
        <span className="badge badge-primary badge-sm">Green Arena</span>
      </div>

      {/* Stats */}
      <div className="mt-5 grid grid-cols-3 gap-3">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-xl bg-base-100 p-3">
            <stat.icon size={18} className="text-primary" />
            <p className="mt-2 text-lg font-bold sm:text-xl">{stat.value}</p>
            <p className="text-xs text-base-content/60">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Bar chart. Each bar grows from 0 to its height when it comes into view. */}
      <div className="mt-5 rounded-xl bg-base-100 p-4">
        <p className="text-sm font-semibold">Bookings this week</p>
        <div className="mt-4 flex h-32 items-end gap-2">
          {week.map((item, index) => (
            <div key={item.day} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
              <motion.div
                initial={{ height: 0 }}
                whileInView={{ height: `${item.value}%` }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.08, ease: "easeOut" }}
                className={`w-full rounded-t-md ${index === week.length - 1 ? "bg-accent" : "bg-primary/70"}`}
              />
              <span className="text-[10px] text-base-content/50">{item.day}</span>
            </div>
          ))}
        </div>
      </div>

      {/* A new booking request waiting for the owner */}
      <div className="mt-5 flex items-center gap-3 rounded-xl border border-warning/40 bg-warning/10 p-3">
        <div className="flex-1">
          <p className="text-sm font-semibold">New booking request</p>
          <p className="text-xs text-base-content/60">Tanvir · Dec 28 · 6:00 PM · Paid</p>
        </div>
        <button className="btn btn-success btn-sm btn-square" aria-label="Approve">
          <Check size={16} />
        </button>
        <button className="btn btn-error btn-outline btn-sm btn-square" aria-label="Reject">
          <X size={16} />
        </button>
      </div>
    </div>
  );
}
