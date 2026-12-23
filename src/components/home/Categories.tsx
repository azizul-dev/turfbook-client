import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { GiCricketBat, GiShuttlecock, GiSoccerBall } from "react-icons/gi";
import FadeIn from "@/components/ui/FadeIn";
import SectionTitle from "@/components/ui/SectionTitle";
import TiltCard from "@/components/ui/TiltCard";

const photo = (id: string) => `https://images.unsplash.com/photo-${id}?w=1000&q=75`;

// "big: true" makes the tile take 2 columns and 2 rows (bento layout)
const categories = [
  {
    name: "Football",
    icon: GiSoccerBall,
    text: "5, 6, 7 and 8-a-side turfs with floodlights",
    image: photo("1517466787929-bc90951d0974"),
    big: true,
  },
  {
    name: "Cricket",
    icon: GiCricketBat,
    text: "Box cricket grounds and nets",
    image: photo("1540747913346-19e32dc3e97e"),
    big: false,
  },
  {
    name: "Badminton",
    icon: GiShuttlecock,
    text: "Indoor courts with good lights",
    image: photo("1626224583764-f87db24ac4ea"),
    big: false,
  },
];

// counts: how many turfs each sport has, e.g. { Football: 5 }. Missing while loading.
export default function Categories({ counts }: { counts?: Record<string, number> }) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionTitle
        label="Choose your sport"
        title="What do you want to play today?"
        text="Pick a sport and see every turf and court for it."
      />

      {/* Bento grid: Football is the big tile on the left, the other two stack on the right */}
      <div className="mt-12 grid gap-5 md:grid-cols-3 md:grid-rows-2">
        {categories.map((category, index) => {
          const count = counts?.[category.name];

          return (
            <FadeIn
              key={category.name}
              delay={index * 0.1}
              className={category.big ? "md:col-span-2 md:row-span-2" : ""}
            >
              <TiltCard>
                <Link
                  href={`/turfs?category=${category.name}`}
                  className={`group relative flex h-full flex-col justify-end overflow-hidden rounded-box border border-base-300 p-6 ${
                    category.big ? "min-h-72 md:min-h-[460px]" : "min-h-56"
                  }`}
                >
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    sizes="(min-width: 768px) 66vw, 100vw"
                    className="object-cover transition duration-700 group-hover:scale-110"
                  />
                  {/* Dark shade from the bottom so the text is easy to read */}
                  <div className="absolute inset-0 bg-linear-to-t from-base-100 via-base-100/60 to-transparent" />

                  {/* Arrow in the top right corner, turns green on hover */}
                  <span className="absolute right-5 top-5 flex size-11 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur transition duration-300 group-hover:rotate-45 group-hover:bg-primary group-hover:text-primary-content">
                    <ArrowUpRight size={20} />
                  </span>

                  <div className="relative">
                    <span className="mb-4 flex size-14 items-center justify-center rounded-2xl bg-primary text-3xl text-primary-content transition duration-300 group-hover:-rotate-12">
                      <category.icon />
                    </span>
                    <h3 className={`font-extrabold text-white ${category.big ? "text-3xl md:text-4xl" : "text-2xl"}`}>
                      {category.name}
                    </h3>
                    <p className="mt-1 text-white/70">{category.text}</p>
                    {count !== undefined && (
                      <span className="badge badge-accent mt-3">
                        {count} {count === 1 ? "place" : "places"}
                      </span>
                    )}
                  </div>
                </Link>
              </TiltCard>
            </FadeIn>
          );
        })}
      </div>
    </section>
  );
}
