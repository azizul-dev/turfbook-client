"use client";

import { useParams } from "next/navigation";
import useAuth from "@/hooks/useAuth";
import useData from "@/hooks/useData";
import { getMyTurf } from "@/services/turfs";
import LoadError from "../LoadError";
import TurfForm from "./TurfForm";

// Loads the turf from the URL (/dashboard/owner/turfs/t1/edit), then shows the form filled in
export default function EditTurf() {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const userId = user?._id ?? "";
  const { data: turf, isLoading, error, reload } = useData(() => getMyTurf(id, userId), `${id}-${userId}`);

  if (!user || isLoading) return <div className="skeleton h-125 w-full" />;
  if (error || !turf) return <LoadError message={error ?? "Turf not found"} onRetry={reload} />;
  return <TurfForm turf={turf} />;
}
