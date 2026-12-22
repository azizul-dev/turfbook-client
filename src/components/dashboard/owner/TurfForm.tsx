"use client";

import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { ImageOff, Save } from "lucide-react";
import type { Turf } from "@/types";
import useAuth from "@/hooks/useAuth";
import { createTurf, updateTurf } from "@/services/turfs";
import { facilityOptions, turfSchema, type TurfInput } from "@/lib/validations";
import { formatHour } from "@/lib/utils";

const hours = Array.from({ length: 25 }, (_, hour) => hour); // 0 ... 24

// One form for both "Add turf" and "Edit turf".
// Give it a `turf` to edit; leave it out to add a new one.
export default function TurfForm({ turf }: { turf?: Turf }) {
  const router = useRouter();
  const { user } = useAuth();
  const isEdit = Boolean(turf);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<TurfInput>({
    resolver: zodResolver(turfSchema),
    defaultValues: turf ?? {
      name: "",
      category: "Football",
      area: "",
      address: "",
      openHour: 6,
      closeHour: 23,
      image: "",
      description: "",
      facilities: [],
    },
  });

  // Watch two fields to show a live photo preview and a letter counter
  const imageUrl = useWatch({ control, name: "image" });
  const description = useWatch({ control, name: "description" }) ?? "";

  async function onSubmit(data: TurfInput) {
    if (!user) return;
    try {
      if (turf) {
        await updateTurf(turf._id, data, user._id);
        toast.success("Turf updated");
      } else {
        await createTurf(data, user._id);
        toast.success("Turf added");
      }
      router.push("/dashboard/owner/turfs");
    } catch (error) {
      toast.error((error as Error).message);
    }
  }

  return (
    <form method="post" onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-6 xl:grid-cols-3">
      <div className="space-y-5 rounded-box border border-base-300 bg-base-200 p-5 sm:p-6 xl:col-span-2">
        <h2 className="text-lg font-bold">Turf details</h2>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Turf name" error={errors.name?.message}>
            <input {...register("name")} className="input w-full" placeholder="Green Arena" />
          </Field>
          <Field label="Sport" error={errors.category?.message}>
            <select {...register("category")} className="select w-full">
              <option>Football</option>
              <option>Cricket</option>
              <option>Badminton</option>
            </select>
          </Field>
          <Field label="Area" error={errors.area?.message}>
            <input {...register("area")} className="input w-full" placeholder="Mirpur" />
          </Field>
          <Field label="Price per hour (৳)" error={errors.pricePerHour?.message}>
            <input
              type="number"
              {...register("pricePerHour", { valueAsNumber: true })}
              className="input w-full"
              placeholder="2500"
            />
          </Field>
        </div>

        <Field label="Full address" error={errors.address?.message}>
          <input {...register("address")} className="input w-full" placeholder="Road 10, Section 2, Mirpur, Dhaka" />
        </Field>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Opens at" error={errors.openHour?.message}>
            <select {...register("openHour", { setValueAs: Number })} className="select w-full">
              {hours.slice(0, 24).map((hour) => (
                <option key={hour} value={hour}>{formatHour(hour)}</option>
              ))}
            </select>
          </Field>
          <Field label="Closes at" error={errors.closeHour?.message}>
            <select {...register("closeHour", { setValueAs: Number })} className="select w-full">
              {hours.slice(1).map((hour) => (
                <option key={hour} value={hour}>{hour === 24 ? "Midnight" : formatHour(hour)}</option>
              ))}
            </select>
          </Field>
        </div>

        <Field label="Description" error={errors.description?.message} hint={`${description.length}/500`}>
          <textarea
            {...register("description")}
            rows={4}
            className="textarea w-full"
            placeholder="Size of the pitch, type of grass, who it suits..."
          />
        </Field>

        <div>
          <p className="mb-2 text-sm font-medium">Facilities</p>
          <div className="flex flex-wrap gap-2">
            {facilityOptions.map((facility) => (
              <label key={facility} className="label cursor-pointer rounded-full border border-base-300 bg-base-100 px-3 py-1.5 text-sm text-base-content has-checked:border-primary has-checked:bg-primary/15">
                <input type="checkbox" value={facility} {...register("facilities")} className="checkbox checkbox-primary checkbox-xs" />
                {facility}
              </label>
            ))}
          </div>
          {errors.facilities && <p className="mt-1 text-sm text-error">{errors.facilities.message}</p>}
        </div>
      </div>

      {/* Photo and save button */}
      <div className="space-y-5">
        <div className="rounded-box border border-base-300 bg-base-200 p-5 sm:p-6">
          <h2 className="text-lg font-bold">Photo</h2>
          <div className="mt-4 flex aspect-4/3 items-center justify-center overflow-hidden rounded-xl bg-base-300">
            {imageUrl && imageUrl.startsWith("https://") ? (
              // Plain <img> on purpose: owners can paste a link from any site for the preview
              // eslint-disable-next-line @next/next/no-img-element
              <img src={imageUrl} alt="Turf preview" className="size-full object-cover" />
            ) : (
              <ImageOff className="text-base-content/30" size={40} />
            )}
          </div>
          <div className="mt-4">
            <Field label="Image link" error={errors.image?.message}>
              <input {...register("image")} className="input w-full" placeholder="https://images.unsplash.com/..." />
            </Field>
          </div>
        </div>

        <button type="submit" disabled={isSubmitting} className="btn btn-primary btn-lg w-full">
          {isSubmitting ? <span className="loading loading-spinner" /> : <Save size={18} />}
          {isEdit ? "Save changes" : "Add turf"}
        </button>
      </div>
    </form>
  );
}

// Label + input + red error text, used for every field above
function Field({
  label,
  error,
  hint,
  children,
}: {
  label: string;
  error?: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 flex justify-between text-sm font-medium">
        {label}
        {hint && <span className="font-normal text-base-content/50">{hint}</span>}
      </span>
      {children}
      {error && <span className="mt-1 block text-sm text-error">{error}</span>}
    </label>
  );
}
