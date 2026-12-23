"use client";

import { useEffect, useRef, useState } from "react";
import Script from "next/script";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { loginWithGoogle } from "@/services/auth";

const CLIENT_ID = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;

// The small part of Google's sign-in library we use (it loads from accounts.google.com)
interface GoogleIdentity {
  accounts: {
    id: {
      initialize: (options: { client_id: string; callback: (response: { credential: string }) => void }) => void;
      renderButton: (element: HTMLElement, options: Record<string, unknown>) => void;
    };
  };
}
declare global {
  interface Window {
    google?: GoogleIdentity;
  }
}

// "Continue with Google".
// 1. Google shows its own button and popup, so we never see the user's Google password.
// 2. Google gives us an ID token (credential), we send it to our server.
// 3. The server checks the token with Google, then sets our own login cookie.
export default function GoogleButton({ redirectTo }: { redirectTo?: string }) {
  const router = useRouter();
  const buttonRef = useRef<HTMLDivElement>(null);
  const [isScriptReady, setIsScriptReady] = useState(() => typeof window !== "undefined" && !!window.google);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const google = window.google;
    const box = buttonRef.current;
    if (!isScriptReady || !google || !box || !CLIENT_ID) return;

    google.accounts.id.initialize({
      client_id: CLIENT_ID,
      callback: async ({ credential }) => {
        setIsLoading(true);
        try {
          const user = await loginWithGoogle(credential);
          toast.success(`Welcome, ${user.name}!`);
          router.push(redirectTo || `/dashboard/${user.role}`);
        } catch (error) {
          toast.error((error as Error).message);
          setIsLoading(false);
        }
      },
    });
    google.accounts.id.renderButton(box, {
      theme: "filled_black",
      size: "large",
      shape: "pill",
      text: "continue_with",
      locale: "en", // same language as the rest of the site
      width: Math.min(box.offsetWidth || 320, 400), // Google allows 400px at most
    });
  }, [isScriptReady, redirectTo, router]);

  if (!CLIENT_ID) {
    return (
      <button type="button" disabled className="btn w-full">
        Google login is not set up
      </button>
    );
  }

  return (
    <>
      <Script src="https://accounts.google.com/gsi/client" strategy="afterInteractive" onReady={() => setIsScriptReady(true)} />
      <div className="relative flex min-h-11 w-full justify-center">
        {!isScriptReady && <div className="skeleton h-11 w-full rounded-full" />}
        <div ref={buttonRef} className={`w-full ${isLoading ? "pointer-events-none opacity-50" : ""}`} />
        {isLoading && <span className="loading loading-spinner absolute top-2.5 text-primary" />}
      </div>
    </>
  );
}
