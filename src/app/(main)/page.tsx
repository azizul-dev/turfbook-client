import { Suspense } from "react";
import Hero from "@/components/home/Hero";
import Categories from "@/components/home/Categories";
import HomeTurfs from "@/components/home/HomeTurfs";
import HowItWorks from "@/components/home/HowItWorks";
import ForOwners from "@/components/home/ForOwners";
import TurfGridSkeleton from "@/components/turf/TurfGridSkeleton";

// Home page. Each section is its own component in src/components/home.
export default function HomePage() {
  return (
    <>
      <Hero />
      {/* Sport tiles + popular turfs need data from the server */}
      <Suspense
        fallback={
          <>
            <Categories />
            <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
              <TurfGridSkeleton />
            </div>
          </>
        }
      >
        <HomeTurfs />
      </Suspense>
      <HowItWorks />
      <ForOwners />
    </>
  );
}
