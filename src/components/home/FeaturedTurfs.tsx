"use client"; // the sport tabs need state (which tab is selected)

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import ShineButton from "@/components/ui/ShineButton";
import TurfCard from "@/components/turf/TurfCard";
import type { Turf } from "@/types";

const tabs = ["All", "Football", "Cricket", "Badminton"];

// turfsByTab: the 6 best-rated turfs for each tab, loaded on the server (see HomeTurfs.tsx)
export default function FeaturedTurfs({ turfsByTab }: { turfsByTab: Record<string, Turf[]> }) {
  const [activeTab, setActiveTab] = useState<string>("All");
  const shownTurfs = turfsByTab[activeTab] ?? [];

  return (
    <section className="bg-base-200/50 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          label="Top rated"
          title="Popular turfs in Dhaka"
          text="Loved by players for good grass, bright lights and fair prices."
        />

        {/* Sport tabs. The green pill slides to the selected tab (layoutId). */}
        <div className="mt-10 flex justify-center">
          <div className="flex gap-1 overflow-x-auto rounded-full border border-base-300 bg-base-100 p-1">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors sm:px-5 ${
                  activeTab === tab ? "text-primary-content" : "text-base-content/70 hover:text-base-content"
                }`}
              >
                {activeTab === tab && (
                  <motion.span
                    layoutId="sport-tab"
                    className="absolute inset-0 rounded-full bg-primary"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative">{tab}</span>
              </button>
            ))}
          </div>
        </div>

        {shownTurfs.length === 0 && (
          <p className="mt-10 text-center text-base-content/60">No turfs to show right now.</p>
        )}

        {/* Cards. "layout" makes cards slide to their new place when the tab changes. */}
        <motion.div layout className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {shownTurfs.map((turf, index) => (
              <motion.div
                key={turf._id}
                layout
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <TurfCard turf={turf} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-12 text-center">
          <ShineButton href="/turfs" variant="outline" className="btn-wide">
            See all turfs <ArrowRight size={18} />
          </ShineButton>
        </div>
      </div>
    </section>
  );
}
