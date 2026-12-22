"use client"; // follows the mouse, so it runs in the browser

import { useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";

// Wrap any card with <TiltCard>:
// 1. the card tilts in 3D toward the mouse
// 2. a soft green light follows the mouse on the card
export default function TiltCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  // Mouse position inside the card, from 0 (left/top) to 1 (right/bottom). 0.5 = center.
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  // useSpring makes the tilt smooth instead of jumpy
  const smoothX = useSpring(mouseX, { stiffness: 200, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 200, damping: 20 });

  // Turn mouse position into a tilt angle: max 8 degrees each way
  const rotateY = useTransform(smoothX, [0, 1], [-8, 8]);
  const rotateX = useTransform(smoothY, [0, 1], [8, -8]);

  // Position of the light, in pixels, and whether the mouse is on the card
  const [light, setLight] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  function handleMouseMove(event: React.MouseEvent<HTMLDivElement>) {
    const box = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - box.left; // mouse x inside the card
    const y = event.clientY - box.top;
    mouseX.set(x / box.width);
    mouseY.set(y / box.height);
    setLight({ x, y });
  }

  function handleMouseLeave() {
    // Go back to flat when the mouse leaves
    mouseX.set(0.5);
    mouseY.set(0.5);
    setIsHovered(false);
  }

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      className={`relative h-full ${className}`}
    >
      {children}

      {/* The light: a round green glow at the mouse position */}
      <div
        className="pointer-events-none absolute inset-0 rounded-box transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(350px circle at ${light.x}px ${light.y}px, rgba(63, 191, 134, 0.18), transparent 70%)`,
        }}
      />
    </motion.div>
  );
}
