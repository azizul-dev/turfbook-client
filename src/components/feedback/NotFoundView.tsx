"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { FaFutbol } from "react-icons/fa";
import { Home, Search } from "lucide-react";

// "Page not found" screen: a ball that missed the goal
export default function NotFoundView() {
  return (
    <section className="relative flex min-h-[70vh] items-center justify-center overflow-hidden px-4 py-16 text-center">
      <div className="absolute left-1/2 top-1/3 size-96 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
      <div className="relative">
        <div className="flex items-center justify-center gap-2 text-8xl font-extrabold sm:text-9xl">
          <span>4</span>
          {/* The 0 is a spinning, bouncing football */}
          <motion.span
            animate={{ y: [0, -24, 0], rotate: [0, 180, 360] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="text-primary"
          >
            <FaFutbol />
          </motion.span>
          <span>4</span>
        </div>
        <h1 className="mt-6 text-3xl font-extrabold sm:text-4xl">Missed the goal!</h1>
        <p className="mx-auto mt-3 max-w-md text-base-content/70">
          The page you are looking for doesn&apos;t exist or was moved.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn btn-primary">
            <Home size={18} /> Back to home
          </Link>
          <Link href="/turfs" className="btn btn-outline">
            <Search size={18} /> Find a turf
          </Link>
        </div>
      </div>
    </section>
  );
}
