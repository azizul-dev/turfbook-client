"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FcGoogle } from "react-icons/fc";
import { toast } from "sonner";
import { loginWithGoogle } from "@/services/auth";

// "Continue with Google" button. After login it goes to `redirectTo`.
export default function GoogleButton({ redirectTo }: { redirectTo?: string }) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  async function handleClick() {
    setIsLoading(true);
    try {
      const user = await loginWithGoogle();
      toast.success(`Welcome, ${user.name}!`);
      router.push(redirectTo || `/dashboard/${user.role}`);
    } catch {
      toast.error("Google login failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={isLoading}
      className="btn w-full border-base-300 bg-base-200 hover:border-primary hover:bg-base-300"
    >
      {isLoading ? <span className="loading loading-spinner loading-sm" /> : <FcGoogle size={20} />}
      Continue with Google
    </button>
  );
}
