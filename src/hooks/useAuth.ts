"use client";

import { useEffect, useSyncExternalStore } from "react";
import { getSessionUser, subscribeToSession } from "@/lib/session";
import { logoutUser, syncSession } from "@/services/auth";

const noop = () => () => {};

// Who is logged in?  const { user, isReady, logout } = useAuth();
// - user: the logged-in user, or null
// - isReady: false on the server and during the first paint (we can't read the browser yet)
export default function useAuth() {
  const user = useSyncExternalStore(subscribeToSession, getSessionUser, () => null);
  const isReady = useSyncExternalStore(noop, () => true, () => false);

  // Check once with the server that the saved user is still valid
  useEffect(() => {
    syncSession();
  }, []);

  return { user, isReady, logout: logoutUser };
}
