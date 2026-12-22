import Navbar from "@/components/layout/Navbar";

// Layout for public pages (home, turfs, login ...).
// "(main)" in brackets is a route group: it groups pages but does not appear in the URL.
// Dashboard pages will get their own layout with a sidebar.
export default function MainLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <Navbar />
      <main className="flex-1">{children}</main>
    </>
  );
}
