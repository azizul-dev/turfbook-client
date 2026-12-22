"use client";

import { useSyncExternalStore } from "react";
import { getSessionUser, subscribeToSession } from "@/lib/session";
import { logoutUser } from "@/services/auth";

const noop = () => () => {};

// Who is logged in?  const { user, isReady, logout } = useAuth();
// - user: the logged-in user, or null
// - isReady: false on the server and during the first paint (we can't read the browser yet)
export default function useAuth() {
  const user = useSyncExternalStore(subscribeToSession, getSessionUser, () => null);
  const isReady = useSyncExternalStore(noop, () => true, () => false);

  return { user, isReady, logout: logoutUser };
}
