import type { Metadata } from "next";
import Logo from "@/components/layout/Logo";
import NotFoundView from "@/components/feedback/NotFoundView";

export const metadata: Metadata = { title: "Page not found | TurfBook" };

// Any URL that matches no page, e.g. /abc
export default function NotFound() {
  return (
    <>
      <header className="border-b border-base-300 px-4 py-4 sm:px-6 lg:px-8">
        <Logo />
      </header>
      <main className="flex-1">
        <NotFoundView />
      </main>
    </>
  );
}
