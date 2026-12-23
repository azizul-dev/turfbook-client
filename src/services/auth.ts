// Every auth call to the server lives here.
// The server sets or clears the httpOnly "token" cookie. We only keep the public user info.
import type { User } from "@/types";
import type { LoginInput, RegisterInput } from "@/lib/validations";
import { api } from "@/lib/api";
import { clearSession, getSessionUser, saveSession } from "@/lib/session";

// Password for every demo account (shown on the login page for testers)
export const DEMO_PASSWORD = "Demo@123";

// POST /api/auth/login
export async function loginUser(data: LoginInput): Promise<User> {
  const { user } = await api<{ user: User }>("/auth/login", { method: "POST", body: data });
  saveSession(user);
  return user;
}

// POST /api/auth/register
export async function registerUser(data: RegisterInput): Promise<User> {
  const { user } = await api<{ user: User }>("/auth/register", { method: "POST", body: data });
  saveSession(user);
  return user;
}

// POST /api/auth/google. `credential` is the ID token Google gave the browser.
export async function loginWithGoogle(credential: string): Promise<User> {
  const { user } = await api<{ user: User }>("/auth/google", { method: "POST", body: { credential } });
  saveSession(user);
  return user;
}

// POST /api/auth/logout: the server clears the cookie
export async function logoutUser(): Promise<void> {
  try {
    await api("/auth/logout", { method: "POST" });
  } finally {
    clearSession();
  }
}

// GET /api/auth/me, once per page load.
// Keeps the saved user in step with the server, e.g. the admin changed the role or blocked them.
let synced = false;
export async function syncSession(): Promise<void> {
  if (synced || !getSessionUser()) return;
  synced = true;
  try {
    const { user } = await api<{ user: User }>("/auth/me");
    saveSession(user);
  } catch {
    clearSession(); // expired, blocked or deleted
  }
}
