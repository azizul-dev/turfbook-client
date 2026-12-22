"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import useAuth from "@/hooks/useAuth";
import Spinner from "@/components/feedback/Spinner";

export default function DashboardRedirect() {
  const router = useRouter();
  const { user, isReady } = useAuth();

  useEffect(() => {
    if (!isReady) return;
    router.replace(user ? `/dashboard/${user.role}` : "/login?redirect=/dashboard");
  }, [isReady, user, router]);

  return <Spinner label="Opening your dashboard..." />;
}
