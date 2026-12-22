"use client"; // error pages must be client components

import ErrorView from "@/components/feedback/ErrorView";

// Catches crashes in public pages. Navbar and footer stay on screen.
export default function MainError({ error, retry }: { error: unknown; retry: () => void }) {
  return <ErrorView error={error} retry={retry} />;
}
