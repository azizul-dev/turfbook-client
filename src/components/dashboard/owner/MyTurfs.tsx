"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Clock, Eye, MapPin, Pencil, Plus, Star, Trash2 } from "lucide-react";
import { toast } from "sonner";
import type { Turf } from "@/types";
import useAuth from "@/hooks/useAuth";
import useData from "@/hooks/useData";
import { deleteTurf, getMyTurfs } from "@/services/turfs";
import { formatHour, formatPrice } from "@/lib/utils";
import EmptyState from "@/components/ui/EmptyState";
import ConfirmDialog from "../ConfirmDialog";
import LoadError from "../LoadError";

export default function MyTurfs() {
  const { user } = useAuth();
  const userId = user?._id ?? "";
  const { data: turfs, isLoading, error, reload } = useData(() => getMyTurfs(userId), userId);
  const [toDelete, setToDelete] = useState<Turf | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  async function handleDelete() {
    if (!toDelete) return;
    setIsDeleting(true);
    try {
      await deleteTurf(toDelete._id, userId);
      toast.success(`${toDelete.name} deleted`);
      setToDelete(null);
      reload();
    } catch (err) {
      toast.error((err as Error).message);
      setToDelete(null);
    } finally {
      setIsDeleting(false);
    }
  }

  if (!user || isLoading) {
    return (
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {[1, 2, 3].map((item) => <div key={item} className="skeleton h-80" />)}
      </div>
    );
  }
  if (error || !turfs) return <LoadError message={error ?? "Could not load your turfs"} onRetry={reload} />;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-base-content/60">
          You have <span className="font-semibold text-base-content">{turfs.length}</span> turf{turfs.length === 1 ? "" : "s"}
        </p>
        <Link href="/dashboard/owner/turfs/new" className="btn btn-primary">
          <Plus size={18} /> Add a turf
        </Link>
      </div>

      {turfs.length === 0 ? (
        <EmptyState title="No turfs yet" text="Add your first turf and start taking bookings." actionLabel="Add a turf" actionHref="/dashboard/owner/turfs/new" />
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {turfs.map((turf) => (
            <div key={turf._id} className="overflow-hidden rounded-box border border-base-300 bg-base-200 transition hover:border-primary/50">
              <div className="relative aspect-video">
                <Image src={turf.image} alt={turf.name} fill sizes="(min-width: 1280px) 30vw, (min-width: 640px) 50vw, 100vw" className="object-cover" unoptimized={!turf.image.includes("images.unsplash.com")} />
                <span className="badge badge-primary absolute left-3 top-3">{turf.category}</span>
                <span className="badge absolute right-3 top-3 gap-1 border-0 bg-base-100/80">
                  <Star size={12} className="fill-accent text-accent" /> {turf.rating || "New"}
                </span>
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-lg font-bold">{turf.name}</h3>
                  <p className="shrink-0 font-bold text-primary">{formatPrice(turf.pricePerHour)}</p>
                </div>
                <p className="mt-2 flex items-center gap-2 text-sm text-base-content/60">
                  <MapPin size={14} /> {turf.area}
                </p>
                <p className="mt-1 flex items-center gap-2 text-sm text-base-content/60">
                  <Clock size={14} /> {formatHour(turf.openHour)} – {formatHour(turf.closeHour)}
                </p>
                <div className="mt-4 flex gap-2">
                  <Link href={`/turfs/${turf._id}`} className="btn btn-ghost btn-sm btn-square" aria-label="View public page">
                    <Eye size={16} />
                  </Link>
                  <Link href={`/dashboard/owner/turfs/${turf._id}/edit`} className="btn btn-outline btn-sm flex-1">
                    <Pencil size={14} /> Edit
                  </Link>
                  <button onClick={() => setToDelete(turf)} className="btn btn-ghost btn-sm flex-1 text-error">
                    <Trash2 size={14} /> Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmDialog
        open={toDelete !== null}
        title={`Delete ${toDelete?.name ?? "turf"}?`}
        text="Players will no longer see or book it. This can't be undone."
        confirmLabel="Yes, delete"
        isWorking={isDeleting}
        onConfirm={handleDelete}
        onClose={() => setToDelete(null)}
      />
    </div>
  );
}
