"use client"; // uses motion for the press effect

import Link from "next/link";
import { motion } from "motion/react";

// A link that looks like a daisyUI button, with two effects:
// 1. a light "shine" sweeps across it on hover
// 2. it grows a little on hover and presses down on click (spring)
// variant: "primary" (filled green) or "outline"
// fullWidth: true makes the button as wide as its parent
export default function ShineButton({
  href,
  children,
  variant = "primary",
  fullWidth = false,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "outline";
  fullWidth?: boolean;
  className?: string;
}) {
  const style = variant === "primary" ? "btn-primary" : "btn-outline btn-primary";
  const width = fullWidth ? "w-full" : "";

  return (
    <motion.div
      whileHover={{ scale: fullWidth ? 1.02 : 1.05 }}
      whileTap={{ scale: 0.92 }}
      transition={{ type: "spring", stiffness: 400, damping: 15 }}
      className={fullWidth ? "block" : "inline-block"}
    >
      <Link href={href} className={`group btn relative overflow-hidden ${style} ${width} ${className}`}>
        {/* The shine: starts outside on the left, moves to the right on hover */}
        <span className="absolute inset-y-0 -left-full w-full -skew-x-12 bg-linear-to-r from-transparent via-white/40 to-transparent transition-all duration-700 group-hover:left-full" />
        <span className="relative flex items-center gap-2">{children}</span>
      </Link>
    </motion.div>
  );
}
