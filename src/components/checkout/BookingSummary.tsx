import Image from "next/image";
import { CalendarDays, Clock, MapPin } from "lucide-react";
import type { Turf } from "@/types";
import { formatHour, formatPrice } from "@/lib/utils";

// Card with the turf photo, the chosen day and time, and the price.
// Used on the checkout page and on the payment success page.
export default function BookingSummary({ turf, date, hour }: { turf: Turf; date: string; hour: number }) {
  const niceDate = new Date(`${date}T00:00`).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="overflow-hidden rounded-box border border-base-300 bg-base-200">
      <div className="relative h-40">
        <Image src={turf.image} alt={turf.name} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
        <div className="absolute inset-0 bg-linear-to-t from-base-200 to-transparent" />
        <span className="badge badge-primary absolute left-4 top-4">{turf.category}</span>
      </div>
      <div className="space-y-3 p-5">
        <h2 className="text-xl font-bold">{turf.name}</h2>
        <p className="flex items-center gap-2 text-sm text-base-content/70">
          <MapPin size={16} className="text-primary" /> {turf.address}
        </p>
        <p className="flex items-center gap-2 text-sm text-base-content/70">
          <CalendarDays size={16} className="text-primary" /> {niceDate}
        </p>
        <p className="flex items-center gap-2 text-sm text-base-content/70">
          <Clock size={16} className="text-primary" /> {formatHour(hour)} – {formatHour(hour + 1)} (1 hour)
        </p>
        <div className="flex justify-between border-t border-base-300 pt-3">
          <span className="font-semibold">Total</span>
          <span className="text-xl font-extrabold text-primary">{formatPrice(turf.pricePerHour)}</span>
        </div>
      </div>
    </div>
  );
}
