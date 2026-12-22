"use client";

import { motion } from "motion/react";
import type { LucideIcon } from "lucide-react";

// One number box on a dashboard: icon, label, big value, small hint
export default function StatCard({
  icon: Icon,
  label,
  value,
  hint,
  index = 0,
}: {
  icon: LucideIcon;
  label: string;
  value: string | number;
  hint?: string;
  index?: number; // position in the row, so the cards appear one after another
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08 }}
      whileHover={{ y: -4 }}
      className="rounded-box border border-base-300 bg-base-200 p-5"
    >
      <div className="flex items-center justify-between">
        <p className="text-sm text-base-content/60">{label}</p>
        <span className="flex size-10 items-center justify-center rounded-xl bg-primary/15 text-primary">
          <Icon size={20} />
        </span>
      </div>
      <p className="mt-3 text-3xl font-extrabold">{value}</p>
      {hint && <p className="mt-1 text-xs text-base-content/50">{hint}</p>}
    </motion.div>
  );
}
