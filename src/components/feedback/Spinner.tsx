"use client";

import { motion } from "motion/react";
import { FaFutbol } from "react-icons/fa";

// Full-page loading: a bouncing football with its shadow
export default function Spinner({ label = "Loading..." }: { label?: string }) {
  return (
    <div role="status" className="flex min-h-[60vh] flex-col items-center justify-center gap-3">
      <motion.span
        animate={{ y: [0, -28, 0], rotate: [0, 360] }}
        transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut" }}
        className="text-5xl text-primary"
      >
        <FaFutbol />
      </motion.span>
      <motion.span
        animate={{ scaleX: [1, 0.5, 1], opacity: [0.4, 0.15, 0.4] }}
        transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut" }}
        className="h-2 w-12 rounded-full bg-base-content"
      />
      <p className="text-sm text-base-content/60">{label}</p>
    </div>
  );
}
