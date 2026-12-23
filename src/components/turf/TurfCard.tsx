import Image from "next/image";
import { ArrowRight, Clock, MapPin, Star } from "lucide-react";
import type { Turf } from "@/types";
import { formatHour, formatPrice } from "@/lib/utils";
import TiltCard from "@/components/ui/TiltCard";
import ShineButton from "@/components/ui/ShineButton";

// One turf in a card. Used on the home page and on the /turfs page.
export default function TurfCard({ turf }: { turf: Turf }) {
  return (
    <TiltCard>
      {/* "group" lets the photo zoom when we hover anywhere on the card */}
      <div className="group card h-full overflow-hidden border border-base-300 bg-base-200 transition duration-300 hover:border-primary/60 hover:shadow-2xl hover:shadow-primary/20">
        {/* Photo with category and rating on top */}
        <figure className="relative aspect-4/3 overflow-hidden">
          <Image
            src={turf.image}
            alt={turf.name}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-linear-to-t from-base-200 to-transparent opacity-60" />
          <span className="badge badge-primary absolute left-3 top-3">{turf.category}</span>
          <span className="badge absolute right-3 top-3 gap-1 border-none bg-base-100/80 backdrop-blur">
            <Star size={12} className="fill-accent text-accent" /> {turf.rating > 0 ? turf.rating : "New"}
          </span>
          {/* Price tag on the photo */}
          <span className="absolute bottom-3 left-3 rounded-full bg-base-100/80 px-3 py-1 text-sm backdrop-blur">
            <span className="font-bold text-primary">{formatPrice(turf.pricePerHour)}</span>
            <span className="text-base-content/60"> / hour</span>
          </span>
        </figure>

        <div className="card-body gap-3 p-5">
          <h3 className="card-title text-lg transition group-hover:text-primary">{turf.name}</h3>

          <div className="space-y-1 text-sm text-base-content/70">
            <p className="flex items-center gap-2">
              <MapPin size={15} className="text-primary" /> {turf.area}, Dhaka
            </p>
            <p className="flex items-center gap-2">
              <Clock size={15} className="text-primary" />
              {formatHour(turf.openHour)} – {formatHour(turf.closeHour)}
            </p>
          </div>

          {/* Facilities as small chips (first 3 only) */}
          <div className="flex flex-wrap gap-1">
            {turf.facilities.slice(0, 3).map((facility) => (
              <span key={facility} className="badge badge-ghost badge-sm">
                {facility}
              </span>
            ))}
          </div>

          {/* mt-auto pushes the button to the bottom of the card */}
          <div className="mt-auto pt-2">
            <ShineButton href={`/turfs/${turf._id}`} fullWidth className="btn-sm">
              Book a slot <ArrowRight size={16} className="transition group-hover:translate-x-1" />
            </ShineButton>
          </div>
        </div>
      </div>
    </TiltCard>
  );
}
