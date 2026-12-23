"use client"; // a form with state, so it runs in the browser

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Building2, Eye, EyeOff, Lock, Mail, User, UserPlus, Users } from "lucide-react";
import { registerSchema, type RegisterInput } from "@/lib/validations";
import { registerUser } from "@/services/auth";
import GoogleButton from "./GoogleButton";
import { safeRedirect } from "@/lib/session";

// The two roles a person can pick when signing up
const roles = [
  { value: "customer", label: "I want to play", text: "Book turfs", icon: Users },
  { value: "owner", label: "I own a turf", text: "Get bookings", icon: Building2 },
] as const;

export default function RegisterForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  // "List your turf" links here with ?role=owner, so we pre-select Owner
  const startRole = searchParams.get("role") === "owner" ? "owner" : "customer";
  // Came from a private page (e.g. checkout)? Go back there after signing up.
  const redirectTo = safeRedirect(searchParams.get("redirect")) || "";

  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
    defaultValues: { role: startRole },
  });

  // Which role card is selected right now (updates when the role changes)
  const selectedRole = useWatch({ control, name: "role" });

  async function onSubmit(data: RegisterInput) {
    try {
      const user = await registerUser(data);
      toast.success(`Account created. Welcome, ${user.name}!`);
      router.push(redirectTo || `/dashboard/${user.role}`);
    } catch (error) {
      toast.error((error as Error).message);
    }
  }

  return (
    <div className="space-y-6">
      <GoogleButton redirectTo={redirectTo} />

      <div className="divider text-sm text-base-content/50">or sign up with email</div>

      {/* method="post": if someone submits before the page is ready, the password never goes into the URL */}
      <form method="post" onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        {/* Role choice: two clickable cards */}
        <div className="grid grid-cols-2 gap-3">
          {roles.map((role) => {
            const isSelected = selectedRole === role.value;
            return (
              <button
                key={role.value}
                type="button"
                onClick={() => setValue("role", role.value)}
                className={`rounded-box border-2 p-4 text-left transition duration-300 ${
                  isSelected
                    ? "border-primary bg-primary/10"
                    : "border-base-300 bg-base-200 hover:border-primary/50"
                }`}
              >
                <role.icon size={22} className={isSelected ? "text-primary" : "text-base-content/50"} />
                <p className="mt-2 font-semibold">{role.label}</p>
                <p className="text-xs text-base-content/60">{role.text}</p>
              </button>
            );
          })}
        </div>

        <div>
          <label className={`input w-full ${errors.name ? "input-error" : ""}`}>
            <User size={18} className="text-base-content/50" />
            <input type="text" placeholder="Full name" {...register("name")} />
          </label>
          {errors.name && <p className="mt-1 text-sm text-error">{errors.name.message}</p>}
        </div>

        <div>
          <label className={`input w-full ${errors.email ? "input-error" : ""}`}>
            <Mail size={18} className="text-base-content/50" />
            <input type="email" placeholder="Email address" {...register("email")} />
          </label>
          {errors.email && <p className="mt-1 text-sm text-error">{errors.email.message}</p>}
        </div>

        <div>
          <label className={`input w-full ${errors.password ? "input-error" : ""}`}>
            <Lock size={18} className="text-base-content/50" />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              {...register("password")}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="text-base-content/50 hover:text-primary"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </label>
          {errors.password ? (
            <p className="mt-1 text-sm text-error">{errors.password.message}</p>
          ) : (
            <p className="mt-1 text-xs text-base-content/50">At least 6 characters, 1 capital letter and 1 number</p>
          )}
        </div>

        <button type="submit" disabled={isSubmitting} className="btn btn-primary w-full">
          {isSubmitting ? <span className="loading loading-spinner loading-sm" /> : <UserPlus size={18} />}
          {isSubmitting ? "Creating account..." : "Create account"}
        </button>
      </form>

      <p className="text-center text-sm text-base-content/70">
        Already have an account?{" "}
        <Link
          href={redirectTo ? `/login?redirect=${encodeURIComponent(redirectTo)}` : "/login"}
          className="link link-primary font-semibold"
        >
          Log in
        </Link>
      </p>
    </div>
  );
}
