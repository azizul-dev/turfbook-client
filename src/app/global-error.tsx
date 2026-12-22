"use client";

import "./globals.css";
import ErrorView from "@/components/feedback/ErrorView";

// Last safety net: used only if the root layout itself crashes.
// It replaces the whole page, so it needs its own <html> and <body>.
export default function GlobalError({ error, retry }: { error: unknown; retry: () => void }) {
  return (
    <html lang="en" data-theme="turfbook">
      <body className="min-h-screen antialiased">
        <title>Something went wrong | TurfBook</title>
        <ErrorView error={error} retry={retry} />
      </body>
    </html>
  );
}
