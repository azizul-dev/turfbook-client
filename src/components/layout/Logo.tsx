import Link from "next/link";
import { Goal } from "lucide-react";

// TurfBook logo: a green icon box + the name. Clicking it goes to the home page.
// light = true makes the text white, for dark backgrounds like the footer.
export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2">
      <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-content">
        <Goal size={20} />
      </span>
      <span className={`text-xl font-extrabold ${light ? "text-white" : ""}`}>
        Turf<span className={light ? "text-accent" : "text-primary"}>Book</span>
      </span>
    </Link>
  );
}
