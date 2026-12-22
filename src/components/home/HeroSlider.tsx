"use client"; // uses a timer and state, so it runs in the browser

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";

// Background photos. They change one after another.
const slides = [
  "https://images.unsplash.com/photo-1556056504-5c7696c4c28d?w=1920&q=80",
  "https://images.unsplash.com/photo-1543326727-cf6c39e8f84c?w=1920&q=80",
  "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=1920&q=80",
];

const SLIDE_TIME = 5000; // 5 seconds per photo

export default function HeroSlider() {
  const [current, setCurrent] = useState(0); // index of the photo on screen

  // Every 5 seconds move to the next photo. After the last one, go back to the first.
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((index) => (index + 1) % slides.length);
    }, SLIDE_TIME);
    return () => clearInterval(timer); // stop the timer when the component is removed
  }, []);

  return (
    <>
      {/* AnimatePresence lets the old photo fade out while the new one fades in */}
      <AnimatePresence>
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <Image
            src={slides[current]}
            alt="Football turf"
            fill
            priority={current === 0}
            sizes="100vw"
            className="object-cover"
          />
        </motion.div>
      </AnimatePresence>

      {/* Dark layer on top of the photo so the white text is easy to read */}
      <div className="absolute inset-0 bg-linear-to-r from-base-100 via-base-100/80 to-base-100/30" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-base-100 to-transparent" />

      {/* Dots: show which photo is on screen. Click a dot to jump to that photo. */}
      <div className="absolute bottom-8 right-6 z-20 flex gap-2 sm:right-10">
        {slides.map((slide, index) => (
          <button
            key={slide}
            onClick={() => setCurrent(index)}
            aria-label={`Show photo ${index + 1}`}
            className={`h-2 rounded-full transition-all duration-500 ${
              index === current ? "w-8 bg-primary" : "w-2 bg-white/40 hover:bg-white/70"
            }`}
          />
        ))}
      </div>
    </>
  );
}
