import Image from "next/image";
import { Star } from "lucide-react";
import FadeIn from "@/components/ui/FadeIn";

// Shared layout for Login and Register:
// left = big photo with a player's review (large screens only), right = the form.
export default function AuthLayout({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-16">
      {/* Left: photo panel */}
      <FadeIn className="relative hidden min-h-[600px] overflow-hidden rounded-box lg:block">
        <Image
          src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=1200&q=80"
          alt="Football on a turf"
          fill
          sizes="50vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-t from-base-100 via-base-100/40 to-transparent" />
        <div className="absolute inset-x-8 bottom-8 rounded-box border border-white/10 bg-base-100/60 p-6 backdrop-blur-md">
          <div className="flex gap-1 text-accent">
            {[1, 2, 3, 4, 5].map((n) => (
              <Star key={n} size={16} className="fill-accent" />
            ))}
          </div>
          <p className="mt-3 text-lg text-white">
            “We used to call 5 turfs to find one free hour. Now our team books in 2 minutes.”
          </p>
          <p className="mt-3 text-sm text-white/60">Tanvir Ahmed · plays every Friday in Mirpur</p>
        </div>
      </FadeIn>

      {/* Right: title and form */}
      <FadeIn delay={0.1} className="flex flex-col justify-center">
        <div className="mx-auto w-full max-w-md">
          <h1 className="text-3xl font-extrabold sm:text-4xl">{title}</h1>
          <p className="mt-2 text-base-content/70">{subtitle}</p>
          <div className="mt-8">{children}</div>
        </div>
      </FadeIn>
    </section>
  );
}
