// Every turf call to the server lives here.
import { api, ApiError } from "@/lib/api";
import type { TurfInput } from "@/lib/validations";
import type { Turf } from "@/types";

export const sortOptions = [
  { value: "rating", label: "Top rated" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "name", label: "Name: A to Z" },
];

// What the Find Turfs page sends (all from the URL, all optional)
export interface TurfQuery {
  search?: string;
  category?: string;
  area?: string;
  sort?: string;
  page?: string;
}

export interface TurfListResult {
  turfs: Turf[];
  total: number; // how many turfs match, on all pages
  page: number;
  totalPages: number;
}

// GET /api/turfs?search=&category=&area=&sort=&page=
// Search, filter, sort and pagination all happen on the server (MongoDB).
export async function getTurfs(query: TurfQuery): Promise<TurfListResult> {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (value) params.set(key, value);
  }
  return api<TurfListResult>(`/turfs?${params.toString()}`);
}

// GET /api/turfs/areas -> every area, for the area filter
export async function getAreas(): Promise<string[]> {
  const { areas } = await api<{ areas: string[] }>("/turfs/areas");
  return areas;
}

// GET /api/turfs/:id -> the turf, or undefined when it doesn't exist (the page shows 404)
export async function getTurfById(id: string): Promise<Turf | undefined> {
  try {
    const { turf } = await api<{ turf: Turf }>(`/turfs/${encodeURIComponent(id)}`);
    return turf;
  } catch (error) {
    if (error instanceof ApiError && (error.status === 404 || error.status === 400)) return undefined;
    throw error;
  }
}

// ---------- Owner: add, edit, delete turfs ----------
// The server reads the owner from the login cookie and checks the turf belongs to them.

export async function getMyTurfs(): Promise<Turf[]> {
  const { turfs } = await api<{ turfs: Turf[] }>("/turfs/mine");
  return turfs;
}

export async function getMyTurf(turfId: string): Promise<Turf> {
  const { turf } = await api<{ turf: Turf }>(`/turfs/mine/${turfId}`);
  return turf;
}

export async function createTurf(data: TurfInput): Promise<Turf> {
  const { turf } = await api<{ turf: Turf }>("/turfs", { method: "POST", body: data });
  return turf;
}

export async function updateTurf(turfId: string, data: TurfInput): Promise<Turf> {
  const { turf } = await api<{ turf: Turf }>(`/turfs/${turfId}`, { method: "PUT", body: data });
  return turf;
}

// The server refuses when the turf has paid or approved bookings
export async function deleteTurf(turfId: string): Promise<void> {
  await api(`/turfs/${turfId}`, { method: "DELETE" });
}
