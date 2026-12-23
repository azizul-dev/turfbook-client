"use client"; // the line fills as you scroll, so it runs in the browser

import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { CalendarClock, CreditCard, Search, Trophy } from "lucide-react";
import FadeIn from "@/components/ui/FadeIn";
import SectionTitle from "@/components/ui/SectionTitle";

// The 4 steps of a booking, in order
const steps = [
  {
    icon: Search,
    title: "Find a turf",
    text: "Search by area and sport. Compare photos, prices and ratings.",
  },
  {
    icon: CalendarClock,
    title: "Pick a free slot",
    text: "Choose a date and see which hours are free. Booked hours are locked.",
  },
  {
    icon: CreditCard,
    title: "Pay online",
    text: "Pay securely with Stripe. Your booking is confirmed only after the payment is verified.",
  },
  {
    icon: Trophy,
    title: "Get approved and play",
    text: "The owner approves your booking. Show up with your team and play.",
  },
];

export default function HowItWorks() {
  const sectionRef = useRef<HTMLDivElement>(null);

  // scrollYProgress goes from 0 to 1 while this section scrolls through the screen
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 80%", "end 60%"],
  });
  const lineProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 20 });

  return (
    // scroll-mt-16 = leave space for the sticky navbar when we jump here from the menu
    <section id="how-it-works" className="scroll-mt-16 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          label="How it works"
          title="From search to kick-off in 4 steps"
          text="No phone calls, no waiting for a reply on Facebook."
        />

        <div ref={sectionRef} className="relative mt-16">
          {/* Grey line behind the steps, and a green line that fills as you scroll (desktop) */}
          <div className="absolute left-0 right-0 top-8 hidden h-1 rounded-full bg-base-300 lg:block" />
          <motion.div
            style={{ scaleX: lineProgress }}
            className="absolute left-0 right-0 top-8 hidden h-1 origin-left rounded-full bg-primary lg:block"
          />

          {/* Same idea for mobile, but the line goes down */}
          <div className="absolute bottom-0 left-8 top-0 w-1 rounded-full bg-base-300 lg:hidden" />
          <motion.div
            style={{ scaleY: lineProgress }}
            className="absolute bottom-0 left-8 top-0 w-1 origin-top rounded-full bg-primary lg:hidden"
          />

          <ol className="relative grid gap-10 lg:grid-cols-4 lg:gap-6">
            {steps.map((step, index) => (
              <li key={step.title}>
                <FadeIn delay={index * 0.15} className="flex gap-5 lg:flex-col">
                  {/* Round icon with the step number */}
                  <div className="relative w-fit shrink-0">
                    <span className="flex size-16 items-center justify-center rounded-full border-4 border-base-100 bg-primary text-primary-content shadow-lg shadow-primary/30">
                      <step.icon size={26} />
                    </span>
                    <span className="absolute -right-1 -top-1 flex size-7 items-center justify-center rounded-full bg-accent text-sm font-bold text-accent-content">
                      {index + 1}
                    </span>
                  </div>

                  <div className="rounded-box border border-base-300 bg-base-200 p-5 transition duration-300 hover:-translate-y-1 hover:border-primary/60">
                    <h3 className="text-lg font-bold">{step.title}</h3>
                    <p className="mt-2 text-sm text-base-content/70">{step.text}</p>
                  </div>
                </FadeIn>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
