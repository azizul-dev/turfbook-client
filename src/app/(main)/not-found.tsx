import NotFoundView from "@/components/feedback/NotFoundView";

// Used when a public page calls notFound(), e.g. /turfs/wrong-id. Navbar and footer stay.
export default function MainNotFound() {
  return <NotFoundView />;
}
