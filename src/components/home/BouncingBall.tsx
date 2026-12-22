"use client"; // animation runs in the browser

import { motion } from "motion/react";
import { FaFutbol } from "react-icons/fa";

// A football that bounces and spins, with a shadow that grows and shrinks under it.
export default function BouncingBall() {
  return (
    <div className="flex flex-col items-center">
      <motion.div
        animate={{ y: [0, -70, 0], rotate: [0, 180, 360] }}
        transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
      >
        <FaFutbol className="text-5xl text-white drop-shadow-lg" />
      </motion.div>

      {/* Shadow: small when the ball is high, big when it touches the ground */}
      <motion.div
        animate={{ scaleX: [1, 0.5, 1], opacity: [0.5, 0.2, 0.5] }}
        transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
        className="mt-2 h-2 w-12 rounded-full bg-black"
      />
    </div>
  );
}
