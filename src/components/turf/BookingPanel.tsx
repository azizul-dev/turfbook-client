"use client"; // the user picks a date and a slot, so this needs state

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, CalendarDays, Clock, ShieldCheck } from "lucide-react";
import type { Turf } from "@/types";
import type { BookedSlot } from "@/services/bookings";
import { formatHour, formatPrice, getNextDays, toDateKey } from "@/lib/utils";

const DAYS_TO_SHOW = 7;

export default function BookingPanel({ turf, bookedSlots }: { turf: Turf; bookedSlots: BookedSlot[] }) {
  // The next 7 days, worked out once when the panel opens
  const [days] = useState(() => getNextDays(DAYS_TO_SHOW));
  const [selectedDate, setSelectedDate] = useState(toDateKey(days[0]));
  const [selectedHour, setSelectedHour] = useState<number | null>(null);

  // Every hour the turf is open: openHour, openHour + 1, ... closeHour - 1
  const hours = Array.from({ length: turf.closeHour - turf.openHour }, (_, index) => turf.openHour + index);

  const isToday = selectedDate === toDateKey(new Date());
  const currentHour = new Date().getHours();

  function isBooked(hour: number) {
    return bookedSlots.some((slot) => slot.date === selectedDate && slot.startHour === hour);
  }

  function isPast(hour: number) {
    return isToday && hour <= currentHour; // today, this hour has already started
  }

  function pickDate(dateKey: string) {
    setSelectedDate(dateKey);
    setSelectedHour(null); // a new day: choose the slot again
  }

  const freeCount = hours.filter((hour) => !isBooked(hour) && !isPast(hour)).length;

  return (
    <div className="rounded-box border border-base-300 bg-base-200 p-5 shadow-xl sm:p-6">
      <p className="text-sm text-base-content/60">Price</p>
      <p className="text-3xl font-extrabold text-primary">
        {formatPrice(turf.pricePerHour)}
        <span className="text-base font-normal text-base-content/60"> / hour</span>
      </p>

      {/* Step 1: choose a day */}
      <h3 className="mt-6 flex items-center gap-2 font-semibold">
        <CalendarDays size={18} className="text-primary" /> 1. Choose a day
      </h3>
      <div className="mt-3 flex gap-2 overflow-x-auto pb-2">
        {days.map((day, index) => {
          const dateKey = toDateKey(day);
          const isSelected = dateKey === selectedDate;
          return (
            <button
              key={dateKey}
              onClick={() => pickDate(dateKey)}
              className={`flex w-16 shrink-0 flex-col items-center rounded-xl border py-2 transition ${
                isSelected
                  ? "border-primary bg-primary text-primary-content"
                  : "border-base-300 bg-base-100 hover:border-primary/60"
              }`}
            >
              <span className="text-xs opacity-80">
                {index === 0 ? "Today" : day.toLocaleDateString("en-US", { weekday: "short" })}
              </span>
              <span className="text-lg font-bold">{day.getDate()}</span>
              <span className="text-xs opacity-80">{day.toLocaleDateString("en-US", { month: "short" })}</span>
            </button>
          );
        })}
      </div>

      {/* Step 2: choose an hour */}
      <div className="mt-5 flex items-center justify-between">
        <h3 className="flex items-center gap-2 font-semibold">
          <Clock size={18} className="text-primary" /> 2. Choose a time
        </h3>
        <span className="text-xs text-base-content/60">{freeCount} free</span>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-3 xl:grid-cols-4">
        {hours.map((hour) => {
          const booked = isBooked(hour);
          const past = isPast(hour);
          const isSelected = hour === selectedHour;
          return (
            <motion.button
              key={hour}
              whileTap={{ scale: 0.9 }}
              disabled={booked || past}
              onClick={() => setSelectedHour(hour)}
              title={booked ? "Already booked" : past ? "This time has passed" : "Free"}
              className={`rounded-lg border px-1 py-2 text-xs font-medium transition sm:text-sm ${
                isSelected
                  ? "border-primary bg-primary text-primary-content shadow-lg shadow-primary/30"
                  : booked
                    ? "cursor-not-allowed border-base-300 bg-base-300/50 text-base-content/30 line-through"
                    : past
                      ? "cursor-not-allowed border-base-300 text-base-content/30"
                      : "border-primary/40 bg-primary/5 hover:border-primary hover:bg-primary/15"
              }`}
            >
              {formatHour(hour)}
            </motion.button>
          );
        })}
      </div>

      {/* Color guide */}
      <div className="mt-3 flex flex-wrap gap-4 text-xs text-base-content/60">
        <span className="flex items-center gap-1">
          <span className="size-3 rounded border border-primary/40 bg-primary/5" /> Free
        </span>
        <span className="flex items-center gap-1">
          <span className="size-3 rounded bg-primary" /> Selected
        </span>
        <span className="flex items-center gap-1">
          <span className="size-3 rounded bg-base-300" /> Booked
        </span>
      </div>

      {/* Summary: slides in after a slot is chosen */}
      <AnimatePresence>
        {selectedHour !== null && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="mt-5 space-y-2 rounded-xl bg-base-100 p-4 text-sm">
              <div className="flex justify-between">
                <span className="text-base-content/60">Date</span>
                <span className="font-medium">
                  {new Date(`${selectedDate}T00:00`).toLocaleDateString("en-US", {
                    weekday: "short",
                    month: "short",
                    day: "numeric",
                  })}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-base-content/60">Time</span>
                <span className="font-medium">
                  {formatHour(selectedHour)} – {formatHour(selectedHour + 1)}
                </span>
              </div>
              <div className="flex justify-between border-t border-base-300 pt-2 text-base">
                <span className="font-semibold">Total</span>
                <span className="font-bold text-primary">{formatPrice(turf.pricePerHour)}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Step 3: go to payment */}
      {selectedHour !== null ? (
        <Link
          href={`/checkout?turf=${turf._id}&date=${selectedDate}&hour=${selectedHour}`}
          className="group btn btn-primary mt-5 w-full"
        >
          Proceed to payment
          <ArrowRight size={18} className="transition group-hover:translate-x-1" />
        </Link>
      ) : (
        <button disabled className="btn mt-5 w-full">
          Pick a time to continue
        </button>
      )}

      <p className="mt-3 flex items-center justify-center gap-1 text-xs text-base-content/50">
        <ShieldCheck size={14} /> Your booking is confirmed only after payment is verified
      </p>
    </div>
  );
}
