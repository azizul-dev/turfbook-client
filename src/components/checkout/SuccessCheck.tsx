"use client";

import { motion } from "motion/react";

// Green circle that pops in, then a tick that draws itself
export default function SuccessCheck() {
  return (
    <motion.div
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 15 }}
      className="mx-auto flex size-24 items-center justify-center rounded-full bg-primary/15 ring-8 ring-primary/5"
    >
      <svg viewBox="0 0 24 24" className="size-12 text-primary" fill="none" stroke="currentColor" strokeWidth={3}>
        <motion.path
          d="M5 13l4 4L19 7"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        />
      </svg>
    </motion.div>
  );
}
