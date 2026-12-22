import { Suspense } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

// Layout for public pages (home, turfs, login ...).
// "(main)" in brackets is a route group: it groups pages but does not appear in the URL.
// Dashboard pages will get their own layout with a sidebar.
export default function MainLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      {/* Navbar reads the current URL (to mark the active link), so Next.js wants it inside a Suspense.
          Until it is ready, an empty bar of the same height keeps the page from jumping. */}
      <Suspense fallback={<div className="sticky top-0 z-40 h-16 border-b border-base-300 bg-base-100/80" />}>
        <Navbar />
      </Suspense>
      <main className="flex-1">{children}</main>
      <Footer />
    </>
  );
}
