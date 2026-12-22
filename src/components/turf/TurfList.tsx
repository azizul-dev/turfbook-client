import FadeIn from "@/components/ui/FadeIn";
import EmptyState from "@/components/ui/EmptyState";
import { getTurfs, type TurfQuery } from "@/services/turfs";
import TurfCard from "./TurfCard";
import Pagination from "./Pagination";

// Server component: asks the service for the turfs that match the URL, then shows them.
export default async function TurfList({ query }: { query: TurfQuery }) {
  const { turfs, total, page, totalPages } = await getTurfs(query);

  if (turfs.length === 0) {
    return (
      <EmptyState
        title="No turfs found"
        text="Try another name, a different sport or a different area."
        actionLabel="Clear filters"
        actionHref="/turfs"
      />
    );
  }

  return (
    <>
      <p className="mb-6 text-sm text-base-content/60">
        Showing <span className="font-semibold text-base-content">{turfs.length}</span> of{" "}
        <span className="font-semibold text-base-content">{total}</span> turfs
      </p>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {turfs.map((turf, index) => (
          <FadeIn key={turf._id} delay={(index % 3) * 0.1}>
            <TurfCard turf={turf} />
          </FadeIn>
        ))}
      </div>

      <Pagination page={page} totalPages={totalPages} query={query} />
    </>
  );
}
