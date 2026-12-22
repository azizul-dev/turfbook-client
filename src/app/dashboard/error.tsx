"use client";

import ErrorView from "@/components/feedback/ErrorView";

// Catches crashes in dashboard pages
export default function DashboardError({ error, retry }: { error: unknown; retry: () => void }) {
  return <ErrorView error={error} retry={retry} />;
}
