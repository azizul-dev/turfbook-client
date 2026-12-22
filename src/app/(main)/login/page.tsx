import { Suspense } from "react";
import type { Metadata } from "next";
import AuthLayout from "@/components/auth/AuthLayout";
import LoginForm from "@/components/auth/LoginForm";

export const metadata: Metadata = { title: "Log in | TurfBook" };

export default function LoginPage() {
  return (
    <AuthLayout title="Welcome back" subtitle="Log in to book a slot or manage your turf.">
      {/* LoginForm reads the URL (?redirect=...), so Next.js needs a Suspense around it */}
      <Suspense fallback={<div className="skeleton h-96 w-full" />}>
        <LoginForm />
      </Suspense>
    </AuthLayout>
  );
}
