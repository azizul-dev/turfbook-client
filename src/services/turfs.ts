// Every turf call to the server lives here.
// Right now it uses demo data. When the backend is ready, getTurfs() will call
// GET /api/turfs?search=...&category=...&sort=...&page=... and the SERVER will do
// the search, filter, sort and pagination. The pages that use it will not change.
import { turfs } from "@/data/turfs";
import { bookings } from "@/data/bookings";
import type { TurfInput } from "@/lib/validations";
import type { Turf } from "@/types";

export const PAGE_SIZE = 6; // turfs per page

export const sortOptions = [
  { value: "rating", label: "Top rated" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "name", label: "Name: A to Z" },
];

// Values that can come from the URL, e.g. /turfs?search=green&page=2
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

// Wait a little, like a real network request
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function getTurfs(query: TurfQuery): Promise<TurfListResult> {
  await wait(500);

  // 1. Search by turf name or area (not case sensitive)
  const search = (query.search || "").trim().toLowerCase();
  let result = turfs.filter(
    (turf) =>
      turf.name.toLowerCase().includes(search) || turf.area.toLowerCase().includes(search),
  );

  // 2. Filter by sport and by area
  if (query.category) {
    result = result.filter((turf) => turf.category === query.category);
  }
  if (query.area) {
    result = result.filter((turf) => turf.area === query.area);
  }

  // 3. Sort
  const sort = query.sort || "rating";
  result = [...result].sort((a, b) => {
    if (sort === "price-asc") return a.pricePerHour - b.pricePerHour;
    if (sort === "price-desc") return b.pricePerHour - a.pricePerHour;
    if (sort === "name") return a.name.localeCompare(b.name);
    return b.rating - a.rating; // "rating": best first
  });

  // 4. Pagination: cut out only the turfs for this page
  const total = result.length;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const page = Math.min(Math.max(1, Number(query.page) || 1), totalPages);
  const start = (page - 1) * PAGE_SIZE;

  return {
    turfs: result.slice(start, start + PAGE_SIZE),
    total,
    page,
    totalPages,
  };
}

// All areas that have at least one turf, A to Z (for the area filter)
export function getAreas(): string[] {
  return [...new Set(turfs.map((turf) => turf.area))].sort();
}

export async function getTurfById(id: string): Promise<Turf | undefined> {
  await wait(300);
  return turfs.find((turf) => turf._id === id);
}

// ---------- Owner: my turfs (Create, Read, Update, Delete) ----------
// Real API: GET/POST /turfs/my, PATCH/DELETE /turfs/:id
// The server takes the owner id from the JWT and checks it on every change (ownership check).
// Demo note: changes live in memory until the page reloads.

// Only the owner of a turf may change it
function findOwnTurf(turfId: string, ownerId: string): Turf {
  const turf = turfs.find((t) => t._id === turfId);
  if (!turf) throw new Error("Turf not found");
  if (turf.ownerId !== ownerId) throw new Error("You can only change your own turfs");
  return turf;
}

export async function getMyTurfs(ownerId: string): Promise<Turf[]> {
  await wait(500);
  return turfs.filter((t) => t.ownerId === ownerId);
}

export async function getMyTurf(turfId: string, ownerId: string): Promise<Turf> {
  await wait(300);
  return findOwnTurf(turfId, ownerId);
}

export async function createTurf(data: TurfInput, ownerId: string): Promise<Turf> {
  await wait(800);
  const turf: Turf = { ...data, _id: `t${Date.now()}`, rating: 0, ownerId };
  turfs.push(turf);
  return turf;
}

export async function updateTurf(turfId: string, data: TurfInput, ownerId: string): Promise<Turf> {
  await wait(800);
  const turf = findOwnTurf(turfId, ownerId);
  Object.assign(turf, data); // ownerId, rating and _id stay the same
  return turf;
}

// Business rule: a turf with upcoming active bookings can't be deleted (players already paid)
export async function deleteTurf(turfId: string, ownerId: string): Promise<void> {
  await wait(800);
  findOwnTurf(turfId, ownerId);
  const hasActiveBookings = bookings.some(
    (b) => b.turfId === turfId && (b.status === "paid" || b.status === "approved"),
  );
  if (hasActiveBookings) {
    throw new Error("This turf has paid or approved bookings. Finish or cancel them first.");
  }
  turfs.splice(turfs.findIndex((t) => t._id === turfId), 1);
}
