import { ArrowRight, CircleCheck } from "lucide-react";
import FadeIn from "@/components/ui/FadeIn";
import ShineButton from "@/components/ui/ShineButton";
import OwnerDashboardPreview from "./OwnerDashboardPreview";

const benefits = [
  "Add your turf with photos, price and opening hours",
  "Approve or reject bookings with one click",
  "No double booking: a paid slot is locked for everyone else",
  "See your bookings and earnings on one dashboard",
];

export default function ForOwners() {
  return (
    <section id="for-owners" className="scroll-mt-16 bg-base-200/50 py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        {/* Left: text and button */}
        <div>
          <FadeIn>
            <p className="text-sm font-semibold uppercase tracking-widest text-accent">For turf owners</p>
            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
              Own a turf? Fill every hour <span className="text-primary">without the phone calls.</span>
            </h2>
            <p className="mt-4 text-base-content/70">
              TurfBook takes the bookings and the payments for you. You only decide who plays.
            </p>
          </FadeIn>

          <ul className="mt-8 space-y-4">
            {benefits.map((benefit, index) => (
              <li key={benefit}>
                <FadeIn delay={index * 0.1} className="flex items-start gap-3">
                  <CircleCheck size={22} className="mt-0.5 shrink-0 text-primary" />
                  <span>{benefit}</span>
                </FadeIn>
              </li>
            ))}
          </ul>

          <FadeIn delay={0.4} className="mt-8">
            <ShineButton href="/register?role=owner">
              List your turf <ArrowRight size={18} />
            </ShineButton>
          </FadeIn>
        </div>

        {/* Right: a preview of the owner dashboard */}
        <FadeIn delay={0.2}>
          <OwnerDashboardPreview />
        </FadeIn>
      </div>
    </section>
  );
}
