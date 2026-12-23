import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, CircleCheck, Clock, MapPin, Star } from "lucide-react";
import FadeIn from "@/components/ui/FadeIn";
import { getTurfById } from "@/services/turfs";
import { getBookedSlots } from "@/services/bookings";
import { formatHour } from "@/lib/utils";
import BookingPanel from "./BookingPanel";

// Server component: loads one turf and its booked slots, then shows the page.
export default async function TurfDetails({ id }: { id: string }) {
  const turf = await getTurfById(id);
  if (!turf) notFound(); // wrong id in the URL: show the 404 page

  const bookedSlots = await getBookedSlots(turf._id);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Breadcrumb: Home > Turfs > Green Arena */}
      <nav className="flex items-center gap-1 text-sm text-base-content/60">
        <Link href="/" className="hover:text-primary">Home</Link>
        <ChevronRight size={14} />
        <Link href="/turfs" className="hover:text-primary">Turfs</Link>
        <ChevronRight size={14} />
        <span className="text-base-content">{turf.name}</span>
      </nav>

      {/* Big photo with the name on it */}
      <FadeIn className="relative mt-5 h-72 overflow-hidden rounded-box sm:h-96">
        <Image src={turf.image} alt={turf.name} fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-linear-to-t from-base-100 via-base-100/30 to-transparent" />
        <div className="absolute bottom-6 left-6 right-6">
          <span className="badge badge-primary">{turf.category}</span>
          <h1 className="mt-3 text-3xl font-extrabold text-white sm:text-5xl">{turf.name}</h1>
          <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-white/80">
            <span className="flex items-center gap-1">
              <Star size={16} className="fill-accent text-accent" /> {turf.rating > 0 ? `${turf.rating} rating` : "New turf"}
            </span>
            <span className="flex items-center gap-1">
              <MapPin size={16} className="text-primary" /> {turf.area}, Dhaka
            </span>
          </div>
        </div>
      </FadeIn>

      <div className="mt-10 grid gap-10 lg:grid-cols-3">
        {/* Left: information */}
        <div className="min-w-0 space-y-8 lg:col-span-2">
          <FadeIn>
            <h2 className="text-2xl font-bold">About this turf</h2>
            <p className="mt-3 leading-relaxed text-base-content/70">{turf.description}</p>
          </FadeIn>

          <FadeIn>
            <h2 className="text-2xl font-bold">Facilities</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {turf.facilities.map((facility) => (
                <div
                  key={facility}
                  className="flex items-center gap-3 rounded-xl border border-base-300 bg-base-200 p-4"
                >
                  <CircleCheck size={20} className="text-primary" /> {facility}
                </div>
              ))}
            </div>
          </FadeIn>

          <FadeIn className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-box border border-base-300 bg-base-200 p-5">
              <Clock className="text-primary" />
              <h3 className="mt-3 font-semibold">Opening hours</h3>
              <p className="mt-1 text-base-content/70">
                Every day, {formatHour(turf.openHour)} – {formatHour(turf.closeHour)}
              </p>
            </div>
            <div className="rounded-box border border-base-300 bg-base-200 p-5">
              <MapPin className="text-primary" />
              <h3 className="mt-3 font-semibold">Address</h3>
              <p className="mt-1 text-base-content/70">{turf.address}</p>
            </div>
          </FadeIn>

          <FadeIn className="rounded-box border border-accent/30 bg-accent/10 p-5">
            <h3 className="font-semibold text-accent">Booking rules</h3>
            <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-base-content/70">
              <li>One booking is one hour.</li>
              <li>We hold your slot for 30 minutes while you pay. If you don't pay, it is freed again.</li>
              <li>The owner approves your booking after payment.</li>
              <li>A booked slot can not be booked again by anyone else.</li>
            </ul>
          </FadeIn>
        </div>

        {/* Right: booking panel, stays in view while scrolling on large screens */}
        <div className="min-w-0 lg:sticky lg:top-24 lg:self-start">
          <BookingPanel turf={turf} bookedSlots={bookedSlots} />
        </div>
      </div>
    </div>
  );
}
