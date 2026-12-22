import { Suspense } from "react";
import type { Metadata } from "next";
import TurfDetails from "@/components/turf/TurfDetails";
import { getTurfById } from "@/services/turfs";

// Browser tab title: "Green Arena | TurfBook"
export async function generateMetadata({ params }: PageProps<"/turfs/[id]">): Promise<Metadata> {
  const { id } = await params;
  const turf = await getTurfById(id);
  return { title: turf ? `${turf.name} | TurfBook` : "Turf not found | TurfBook" };
}

// /turfs/t1, /turfs/t2 ... the part after /turfs/ is the turf id
export default function TurfDetailsPage({ params }: PageProps<"/turfs/[id]">) {
  return (
    <Suspense fallback={<DetailsSkeleton />}>
      <TurfDetailsLoader params={params} />
    </Suspense>
  );
}

// Reads the id from the URL, then shows the turf
async function TurfDetailsLoader({ params }: Pick<PageProps<"/turfs/[id]">, "params">) {
  const { id } = await params;
  return <TurfDetails id={id} />;
}

// Grey boxes in the shape of the page, shown while it loads
function DetailsSkeleton() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="skeleton h-4 w-48" />
      <div className="skeleton mt-5 h-72 w-full sm:h-96" />
      <div className="mt-10 grid gap-10 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          <div className="skeleton h-8 w-60" />
          <div className="skeleton h-24 w-full" />
          <div className="skeleton h-40 w-full" />
        </div>
        <div className="skeleton h-[480px] w-full" />
      </div>
    </div>
  );
}
