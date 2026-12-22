"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Home, RotateCw, TriangleAlert } from "lucide-react";

// Shown when a page crashes. "Try again" renders the page again.
export default function ErrorView({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error); // later: send to an error tracking service
  }, [error]);

  return (
    <section className="flex min-h-[70vh] items-center justify-center px-4 py-16">
      <div className="max-w-md rounded-box border border-error/30 bg-error/5 px-6 py-12 text-center">
        <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-error/15 text-error">
          <TriangleAlert size={30} />
        </span>
        <h1 className="mt-5 text-2xl font-bold">Something went wrong</h1>
        <p className="mt-2 text-base-content/70">
          Sorry, this page couldn&apos;t load. Please try again in a moment.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button onClick={retry} className="btn btn-primary">
            <RotateCw size={18} /> Try again
          </button>
          <Link href="/" className="btn btn-ghost">
            <Home size={18} /> Home
          </Link>
        </div>
      </div>
    </section>
  );
}
