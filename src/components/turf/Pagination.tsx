import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { TurfQuery } from "@/services/turfs";

// Page buttons: « 1 2 3 »
// Each button is a link that keeps the current search and filters and only changes ?page=
export default function Pagination({
  page,
  totalPages,
  query,
}: {
  page: number;
  totalPages: number;
  query: TurfQuery;
}) {
  if (totalPages <= 1) return null; // nothing to show for one page

  function pageLink(pageNumber: number) {
    const params = new URLSearchParams();
    Object.entries(query).forEach(([key, value]) => {
      if (value && key !== "page") params.set(key, value);
    });
    params.set("page", String(pageNumber));
    return `/turfs?${params.toString()}`;
  }

  const pages = Array.from({ length: totalPages }, (_, index) => index + 1); // [1, 2, 3 ...]

  return (
    <nav aria-label="Pages" className="mt-12 flex justify-center">
      <div className="join">
        {page > 1 ? (
          <Link href={pageLink(page - 1)} className="btn join-item" aria-label="Previous page">
            <ChevronLeft size={18} />
          </Link>
        ) : (
          <button className="btn join-item" disabled aria-label="Previous page">
            <ChevronLeft size={18} />
          </button>
        )}

        {pages.map((pageNumber) => (
          <Link
            key={pageNumber}
            href={pageLink(pageNumber)}
            aria-current={pageNumber === page ? "page" : undefined}
            className={`btn join-item ${pageNumber === page ? "btn-primary" : ""}`}
          >
            {pageNumber}
          </Link>
        ))}

        {page < totalPages ? (
          <Link href={pageLink(page + 1)} className="btn join-item" aria-label="Next page">
            <ChevronRight size={18} />
          </Link>
        ) : (
          <button className="btn join-item" disabled aria-label="Next page">
            <ChevronRight size={18} />
          </button>
        )}
      </div>
    </nav>
  );
}
