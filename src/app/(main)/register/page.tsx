import { Suspense } from "react";
import type { Metadata } from "next";
import AuthLayout from "@/components/auth/AuthLayout";
import RegisterForm from "@/components/auth/RegisterForm";

export const metadata: Metadata = { title: "Create account | TurfBook" };

export default function RegisterPage() {
  return (
    <AuthLayout title="Create your account" subtitle="Join as a player or list your own turf.">
      {/* RegisterForm reads the URL (?role=owner, ?redirect=...), so Next.js needs a Suspense around it */}
      <Suspense fallback={<div className="skeleton h-[500px] w-full" />}>
        <RegisterForm />
      </Suspense>
    </AuthLayout>
  );
}
