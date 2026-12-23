import Categories from "@/components/home/Categories";
import FeaturedTurfs from "@/components/home/FeaturedTurfs";
import { getTurfs } from "@/services/turfs";
import type { Turf } from "@/types";

const tabs = ["All", "Football", "Cricket", "Badminton"];

// Loads the home page turf data on the server, in parallel:
// the 6 best-rated turfs for each tab, and how many turfs each sport has.
export default async function HomeTurfs() {
  let turfsByTab: Record<string, Turf[]> = {};
  let counts: Record<string, number> | undefined;

  try {
    const results = await Promise.all(
      tabs.map((tab) => getTurfs({ sort: "rating", category: tab === "All" ? undefined : tab })),
    );
    turfsByTab = Object.fromEntries(tabs.map((tab, i) => [tab, results[i].turfs]));
    counts = Object.fromEntries(tabs.slice(1).map((tab, i) => [tab, results[i + 1].total]));
  } catch {
    // Server not reachable: the home page still shows, just without turf cards
  }

  return (
    <>
      <Categories counts={counts} />
      <FeaturedTurfs turfsByTab={turfsByTab} />
    </>
  );
}
