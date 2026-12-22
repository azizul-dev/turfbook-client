import Hero from "@/components/home/Hero";
import Categories from "@/components/home/Categories";
import FeaturedTurfs from "@/components/home/FeaturedTurfs";
import HowItWorks from "@/components/home/HowItWorks";
import ForOwners from "@/components/home/ForOwners";

// Home page. Each section is its own component in src/components/home.
export default function HomePage() {
  return (
    <>
      <Hero />
      <Categories />
      <FeaturedTurfs />
      <HowItWorks />
      <ForOwners />
    </>
  );
}
