// One small helper for every call to the TurfBook API.
//   const { turfs } = await api<{ turfs: Turf[] }>("/turfs?page=2");
//   await api("/bookings/123/cancel", { method: "PATCH" });
import { clearSession } from "@/lib/session";

// In the browser we call our own domain (/api/...), and next.config.ts forwards it to the server.
// On the Next.js server (server components) there is no "own domain", so we call the API directly.
const isBrowser = typeof window !== "undefined";
const BASE_URL = isBrowser ? "/api" : `${process.env.API_URL ?? "http://localhost:5050"}/api`;

// An error that also knows the HTTP status, e.g. 404 when a turf doesn't exist
export class ApiError extends Error {
  constructor(message: string, public status: number) {
    super(message);
  }
}

interface Options {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  body?: unknown;
}

export async function api<T>(path: string, { method = "GET", body }: Options = {}): Promise<T> {
  let response: Response;
  try {
    response = await fetch(BASE_URL + path, {
      method,
      headers: body ? { "Content-Type": "application/json" } : undefined,
      body: body ? JSON.stringify(body) : undefined,
      credentials: "include", // send the httpOnly login cookie
      cache: "no-store", // always fresh data (slots and bookings change often)
    });
  } catch {
    throw new Error("Can't reach the server. Check your internet and try again.");
  }

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    // 401 = the cookie is missing or expired: forget the saved user so the UI shows "logged out"
    if (response.status === 401 && isBrowser) clearSession();
    throw new ApiError(data.message ?? "Something went wrong. Please try again.", response.status);
  }
  return data as T;
}
