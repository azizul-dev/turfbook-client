"use client"; // animation runs in the browser

import { motion } from "motion/react";
import { FaFutbol } from "react-icons/fa";

// A small football that rolls along the bottom of the hero, from left to right, again and again.
export default function RollingBall() {
  return (
    <div className="absolute inset-x-0 bottom-3 z-10 overflow-hidden">
      <motion.div
        initial={{ x: "-10vw" }}
        animate={{ x: "110vw", rotate: 1080 }}
        transition={{ duration: 9, repeat: Infinity, ease: "linear", repeatDelay: 2 }}
        className="w-fit"
      >
        <FaFutbol className="text-xl text-white/70" />
      </motion.div>
    </div>
  );
}
