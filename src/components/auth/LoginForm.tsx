"use client"; // a form with state, so it runs in the browser

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Eye, EyeOff, LogIn, Mail, Lock } from "lucide-react";
import { loginSchema, type LoginInput } from "@/lib/validations";
import { DEMO_PASSWORD, loginUser } from "@/services/auth";
import { safeRedirect } from "@/lib/session";
import GoogleButton from "./GoogleButton";

// One-click demo logins, so reviewers can test every role quickly
const demoAccounts = [
  { role: "Customer", email: "tanvir@gmail.com" },
  { role: "Owner", email: "rakib.owner@turfbook.com" },
  { role: "Admin", email: "admin@turfbook.com" },
];

export default function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  // If the user came from a private page, we send them back there after login
  const redirectTo = safeRedirect(searchParams.get("redirect")) || "";

  const [showPassword, setShowPassword] = useState(false);

  // react-hook-form handles the inputs; zodResolver checks them with our zod rules
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<LoginInput>({ resolver: zodResolver(loginSchema) });

  // Runs only when every field is valid
  async function onSubmit(data: LoginInput) {
    try {
      const user = await loginUser(data);
      toast.success(`Welcome back, ${user.name}!`);
      router.push(redirectTo || `/dashboard/${user.role}`);
    } catch (error) {
      toast.error((error as Error).message);
    }
  }

  function fillDemo(email: string) {
    setValue("email", email, { shouldValidate: true });
    setValue("password", DEMO_PASSWORD, { shouldValidate: true });
  }

  return (
    <div className="space-y-6">
      {/* Message when the user was sent here from a private page */}
      {redirectTo && (
        <div role="alert" className="alert alert-warning alert-soft">
          Please log in to continue. We will take you back after login.
        </div>
      )}

      <GoogleButton redirectTo={redirectTo} />

      <div className="divider text-sm text-base-content/50">or log in with email</div>

      {/* noValidate = turn off the browser's own checks, zod does the checking */}
      {/* method="post": if someone submits before the page is ready, the password never goes into the URL */}
      <form method="post" onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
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
          {errors.password && <p className="mt-1 text-sm text-error">{errors.password.message}</p>}
        </div>

        <button type="submit" disabled={isSubmitting} className="btn btn-primary w-full">
          {isSubmitting ? <span className="loading loading-spinner loading-sm" /> : <LogIn size={18} />}
          {isSubmitting ? "Logging in..." : "Log in"}
        </button>
      </form>

      {/* Demo accounts */}
      <div className="rounded-box border border-dashed border-base-300 p-4">
        <p className="text-sm font-semibold">Try a demo account</p>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {demoAccounts.map((account) => (
            <button
              key={account.role}
              type="button"
              onClick={() => fillDemo(account.email)}
              className="btn btn-sm btn-outline btn-primary"
            >
              {account.role}
            </button>
          ))}
        </div>
      </div>

      <p className="text-center text-sm text-base-content/70">
        New to TurfBook?{" "}
        <Link
          href={redirectTo ? `/register?redirect=${encodeURIComponent(redirectTo)}` : "/register"}
          className="link link-primary font-semibold"
        >
          Create an account
        </Link>
      </p>
    </div>
  );
}
