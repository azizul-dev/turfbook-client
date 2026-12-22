"use client";

import { motion } from "motion/react";
import { formatPrice } from "@/lib/utils";

// Simple bar chart made with divs: one bar per turf, width = share of the biggest income.
// No chart library needed for this.
export default function IncomeChart({ data }: { data: { name: string; income: number }[] }) {
  const max = Math.max(...data.map((item) => item.income), 1); // avoid dividing by 0

  return (
    <ul className="space-y-4">
      {data.map((item, index) => (
        <li key={item.name}>
          <div className="mb-1 flex justify-between gap-3 text-sm">
            <span className="truncate font-medium">{item.name}</span>
            <span className="shrink-0 text-base-content/70">{formatPrice(item.income)}</span>
          </div>
          <div className="h-3 overflow-hidden rounded-full bg-base-300">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${(item.income / max) * 100}%` }}
              transition={{ delay: 0.2 + index * 0.1, duration: 0.8, ease: "easeOut" }}
              className="h-full rounded-full bg-linear-to-r from-primary to-accent"
            />
          </div>
        </li>
      ))}
    </ul>
  );
}
