import Link from "next/link";
import { CircleAlert } from "lucide-react";

// Shown when the slot can't be booked (taken, passed, wrong link ...)
export default function CheckoutError({ message, turfId }: { message: string; turfId?: string }) {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center rounded-box border border-error/30 bg-error/5 px-6 py-14 text-center">
      <span className="flex size-16 items-center justify-center rounded-full bg-error/15 text-error">
        <CircleAlert size={30} />
      </span>
      <h1 className="mt-5 text-2xl font-bold">Can&apos;t book this slot</h1>
      <p className="mt-2 text-base-content/70">{message}</p>
      <Link href={turfId ? `/turfs/${turfId}` : "/turfs"} className="btn btn-primary mt-6">
        Choose another slot
      </Link>
    </div>
  );
}
