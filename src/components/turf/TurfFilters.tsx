"use client"; // reads and changes the URL, so it runs in the browser

import { useEffect, useState, useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { motion } from "motion/react";
import { MapPin, Search, SlidersHorizontal, X } from "lucide-react";
import useDebounce from "@/hooks/useDebounce";
import { sortOptions } from "@/services/turfs";

const categories = ["All", "Football", "Cricket", "Badminton"];

// The filter bar. It never filters by itself: it only writes the choices into the URL
// (?search=...&category=...). The page reads the URL and asks the server for the right turfs.
export default function TurfFilters({ areas }: { areas: string[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition(); // true while the new list loads

  const currentCategory = searchParams.get("category") || "All";
  const currentArea = searchParams.get("area") || "";
  const currentSort = searchParams.get("sort") || "rating";

  const [search, setSearch] = useState(searchParams.get("search") || "");
  const debouncedSearch = useDebounce(search, 500);

  // Change one value in the URL. Any change sends the user back to page 1.
  function updateParam(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value && value !== "All") {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    params.delete("page");
    startTransition(() => {
      router.replace(`${pathname}?${params.toString()}`, { scroll: false });
    });
  }

  // When the user stops typing for 0.5s, put the search text in the URL
  useEffect(() => {
    if (debouncedSearch !== (searchParams.get("search") || "")) {
      updateParam("search", debouncedSearch);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- run only when the typed text settles
  }, [debouncedSearch]);

  // If the URL search changes from outside (e.g. the "Clear filters" link), update the box too.
  // We remember the last URL value; when it changes, we copy it into the box.
  // (React docs: "adjusting state when a prop changes", no useEffect needed.)
  const urlSearch = searchParams.get("search") || "";
  const [lastUrlSearch, setLastUrlSearch] = useState(urlSearch);
  if (urlSearch !== lastUrlSearch) {
    setLastUrlSearch(urlSearch);
    if (urlSearch !== debouncedSearch) setSearch(urlSearch);
  }

  const hasFilters = search || currentCategory !== "All" || currentArea || currentSort !== "rating";

  function clearAll() {
    setSearch("");
    startTransition(() => router.replace(pathname, { scroll: false }));
  }

  return (
    <div className="z-30 border-y border-base-300 bg-base-100/85 py-4 backdrop-blur-md lg:sticky lg:top-16">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
        {/* Search box */}
        <label className="input w-full lg:flex-1">
          {isPending ? (
            <span className="loading loading-spinner loading-sm text-primary" />
          ) : (
            <Search size={18} className="text-base-content/50" />
          )}
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search turf or area"
          />
        </label>

        {/* Sport pills. The green pill slides to the chosen sport. */}
        <div className="flex gap-1 overflow-x-auto rounded-full border border-base-300 bg-base-200 p-1 lg:shrink-0">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => updateParam("category", category)}
              className={`relative shrink-0 rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                currentCategory === category ? "text-primary-content" : "text-base-content/70 hover:text-base-content"
              }`}
            >
              {currentCategory === category && (
                <motion.span
                  layoutId="filter-pill"
                  className="absolute inset-0 rounded-full bg-primary"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <span className="relative">{category}</span>
            </button>
          ))}
        </div>

        <div className="flex gap-3 lg:ml-auto">
          {/* Area */}
          <label className="select w-full lg:w-40">
            <MapPin size={16} className="text-primary" />
            <select value={currentArea} onChange={(event) => updateParam("area", event.target.value)}>
              <option value="">All areas</option>
              {areas.map((area) => (
                <option key={area}>{area}</option>
              ))}
            </select>
          </label>

          {/* Sort */}
          <label className="select w-full lg:w-48">
            <SlidersHorizontal size={16} className="text-primary" />
            <select value={currentSort} onChange={(event) => updateParam("sort", event.target.value)}>
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>

          {hasFilters && (
            <button onClick={clearAll} className="btn btn-ghost btn-square shrink-0" aria-label="Clear all filters">
              <X size={18} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
