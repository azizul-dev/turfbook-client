// Demo login session, kept in the browser.
//
// How it will work with the backend:
// the server sends the JWT in an httpOnly cookie named "token". JavaScript can not read that cookie
// (safe from XSS), but the browser sends it with every request, and src/proxy.ts can see it.
//
// Until the backend is ready we copy that idea:
// - a cookie named "token" (so src/proxy.ts can guard private pages the same way)
// - the user's name, email and role in localStorage (so the navbar can show who is logged in)
import type { User } from "@/types";

const USER_KEY = "turfbook_user";
const TOKEN_COOKIE = "token";
const SEVEN_DAYS = 60 * 60 * 24 * 7; // in seconds

// Components that show the user listen here, so they update right after login or logout
const listeners = new Set<() => void>();

function notifyListeners() {
  listeners.forEach((listener) => listener());
}

export function saveSession(user: User) {
  localStorage.setItem(USER_KEY, JSON.stringify(user));
  document.cookie = `${TOKEN_COOKIE}=demo-${user._id}; path=/; max-age=${SEVEN_DAYS}; samesite=lax`;
  notifyListeners();
}

export function clearSession() {
  localStorage.removeItem(USER_KEY);
  document.cookie = `${TOKEN_COOKIE}=; path=/; max-age=0`;
  notifyListeners();
}

// React asks for the user many times, so we keep the last parsed result
// and return the same object until localStorage changes.
let lastRaw: string | null = null;
let lastUser: User | null = null;

export function getSessionUser(): User | null {
  const raw = localStorage.getItem(USER_KEY);
  if (raw !== lastRaw) {
    lastRaw = raw;
    lastUser = raw ? (JSON.parse(raw) as User) : null;
  }
  return lastUser;
}

export function subscribeToSession(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener); // login or logout in another tab
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

// Only allow going back to a page on our own site after login.
// "/checkout?turf=t1" is fine. "https://evil.com" or "//evil.com" is not (open redirect).
export function safeRedirect(path: string | null): string | null {
  if (path && path.startsWith("/") && !path.startsWith("//")) return path;
  return null;
}
