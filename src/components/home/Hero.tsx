import Form from "next/form";
import { CalendarCheck, MapPin, Search, ShieldCheck, Star } from "lucide-react";
import FadeIn from "@/components/ui/FadeIn";
import HeroSlider from "./HeroSlider";
import BouncingBall from "./BouncingBall";
import RollingBall from "./RollingBall";

const areas = ["Mirpur", "Dhanmondi", "Uttara", "Bashundhara", "Gulshan", "Banani", "Badda", "Mohammadpur"];
const categories = ["Football", "Cricket", "Badminton"];

const highlights = [
  { icon: CalendarCheck, text: "Live free slots" },
  { icon: ShieldCheck, text: "Secure online payment" },
  { icon: Star, text: "Top rated turfs" },
];

export default function Hero() {
  // Hero height = full screen minus the 4rem (64px) navbar
  return (
    <section className="relative flex min-h-[calc(100svh-4rem)] items-center overflow-hidden">
      {/* Full-size background photos that change every 5 seconds */}
      <HeroSlider />

      {/* Content on top of the photos (z-10 keeps it above them) */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <FadeIn>
            <span className="badge badge-primary badge-outline gap-2 bg-base-100/40 py-3 backdrop-blur">
              <span className="size-2 animate-pulse rounded-full bg-primary" />
              Dhaka&apos;s turf booking platform
            </span>
          </FadeIn>

          <FadeIn delay={0.1}>
            <h1 className="mt-6 text-4xl font-extrabold leading-tight text-white sm:text-5xl xl:text-7xl">
              Book your next match <span className="text-primary">in minutes</span>, not phone calls.
            </h1>
          </FadeIn>

          <FadeIn delay={0.2}>
            <p className="mt-5 max-w-xl text-lg text-white/80">
              Find a turf near you, see free hourly slots, pay online and get your booking confirmed
              by the owner. No double booking, no confusion.
            </p>
          </FadeIn>

          {/* Search box. <Form> sends the values to /turfs?area=...&category=... */}
          <FadeIn delay={0.3}>
            <Form
              action="/turfs"
              className="mt-8 grid gap-3 rounded-box border border-white/10 bg-base-100/60 p-3 shadow-2xl backdrop-blur-md sm:grid-cols-3"
            >
              <label className="select w-full border-none bg-base-100">
                <MapPin size={18} className="text-primary" />
                <select name="area" defaultValue="">
                  <option value="">Any area</option>
                  {areas.map((area) => (
                    <option key={area}>{area}</option>
                  ))}
                </select>
              </label>

              <select name="category" defaultValue="" className="select w-full border-none bg-base-100">
                <option value="">Any sport</option>
                {categories.map((category) => (
                  <option key={category}>{category}</option>
                ))}
              </select>

              <button type="submit" className="btn btn-primary">
                <Search size={18} /> Search
              </button>
            </Form>
          </FadeIn>

          <FadeIn delay={0.4}>
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/80">
              {highlights.map((item) => (
                <li key={item.text} className="flex items-center gap-2">
                  <item.icon size={16} className="text-primary" /> {item.text}
                </li>
              ))}
            </ul>
          </FadeIn>
        </div>
      </div>

      {/* Bouncing football on the right (large screens only) */}
      <div className="absolute bottom-24 right-16 z-10 hidden lg:block xl:right-32">
        <BouncingBall />
      </div>

      {/* Small football rolling along the bottom */}
      <RollingBall />
    </section>
  );
}
