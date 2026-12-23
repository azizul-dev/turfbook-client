import { Suspense } from "react";
import type { Metadata } from "next";
import TurfFilters from "@/components/turf/TurfFilters";
import TurfList from "@/components/turf/TurfList";
import TurfGridSkeleton from "@/components/turf/TurfGridSkeleton";
import { getAreas, type TurfQuery } from "@/services/turfs";

export const metadata: Metadata = { title: "Find Turfs | TurfBook" };

export default function TurfsPage({ searchParams }: PageProps<"/turfs">) {
  return (
    <>
      {/* Page header */}
      <section className="relative overflow-hidden py-14">
        <div className="absolute -top-24 left-1/2 size-96 -translate-x-1/2 rounded-full bg-primary/15 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">Find turfs</p>
          <h1 className="mt-3 text-4xl font-extrabold sm:text-5xl">Find your next pitch</h1>
          <p className="mx-auto mt-4 max-w-xl text-base-content/70">
            Search by name or area, filter by sport and sort by price or rating.
          </p>
        </div>
      </section>

      {/* The filter bar and the list read the URL, so each sits inside a Suspense */}
      <Suspense fallback={<div className="h-20 border-y border-base-300" />}>
        <FiltersWithAreas />
      </Suspense>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <Suspense fallback={<TurfGridSkeleton />}>
          <TurfResults searchParams={searchParams} />
        </Suspense>
      </section>
    </>
  );
}

// The area list comes from the server, then the filter bar shows it
async function FiltersWithAreas() {
  const areas = await getAreas();
  return <TurfFilters areas={areas} />;
}

// Reads ?search=...&category=... from the URL and passes them to the list
async function TurfResults({ searchParams }: Pick<PageProps<"/turfs">, "searchParams">) {
  const params = await searchParams;
  // Each URL value can be a string, a list or missing. We keep only plain strings.
  const read = (key: string) => (typeof params[key] === "string" ? params[key] : undefined);

  const query: TurfQuery = {
    search: read("search"),
    category: read("category"),
    area: read("area"),
    sort: read("sort"),
    page: read("page"),
  };

  return <TurfList query={query} />;
}
