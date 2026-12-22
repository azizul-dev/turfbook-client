import Link from "next/link";
import { Goal } from "lucide-react";

// TurfBook logo: a green icon box + the name. Clicking it goes to the home page.
export default function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2">
      <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-content">
        <Goal size={20} />
      </span>
      <span className="text-xl font-extrabold">
        Turf<span className="text-primary">Book</span>
      </span>
    </Link>
  );
}
