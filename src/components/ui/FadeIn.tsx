"use client"; // animation runs in the browser

import { motion } from "motion/react";

// Wrap any content with <FadeIn> and it gently moves up and fades in
// when it scrolls into view. delay = wait (in seconds) before starting.
export default function FadeIn({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }} // play once, when 20% is visible
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
