import Hero from "@/components/home/Hero";
import Categories from "@/components/home/Categories";
import FeaturedTurfs from "@/components/home/FeaturedTurfs";

// Home page. Each section is its own component in src/components/home.
export default function HomePage() {
  return (
    <>
      <Hero />
      <Categories />
      <FeaturedTurfs />
    </>
  );
}
