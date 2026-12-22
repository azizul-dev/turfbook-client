// Every admin call to the server lives here. Right now it uses demo data.
// Real API: all routes below sit behind verifyToken + verifyAdmin on the server,
// so only a logged-in admin can call them.
import { users } from "@/data/users";
import { turfs } from "@/data/turfs";
import { bookings, payments } from "@/data/bookings";
import type { Booking, BookingStatus, Payment, Role, User, UserStatus } from "@/types";

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// ---------- Users ----------

export interface UserQuery {
  search?: string;
  role?: Role | "all";
}

// GET /admin/users?search=...&role=...
export async function getUsers({ search = "", role = "all" }: UserQuery): Promise<User[]> {
  await wait(500);
  const text = search.trim().toLowerCase();
  return users
    .filter((u) => role === "all" || u.role === role)
    .filter((u) => !text || u.name.toLowerCase().includes(text) || u.email.toLowerCase().includes(text));
}

// An admin can't change or block themself (so the site never loses its last admin by mistake)
function findOtherUser(userId: string, adminId: string): User {
  if (userId === adminId) throw new Error("You can't change your own account");
  const user = users.find((u) => u._id === userId);
  if (!user) throw new Error("User not found");
  return user;
}

// PATCH /admin/users/:id/role
export async function updateUserRole(userId: string, role: Role, adminId: string): Promise<void> {
  await wait(600);
  findOtherUser(userId, adminId).role = role;
}

// PATCH /admin/users/:id/status   (a blocked user can't log in, see services/auth.ts)
export async function updateUserStatus(userId: string, status: UserStatus, adminId: string): Promise<void> {
  await wait(600);
  findOtherUser(userId, adminId).status = status;
}

// ---------- Bookings and payments ----------

// GET /admin/bookings
export async function getAllBookings(): Promise<Booking[]> {
  await wait(500);
  return [...bookings].sort((a, b) => b.date.localeCompare(a.date) || b.startHour - a.startHour);
}

// GET /admin/payments
export async function getAllPayments(): Promise<Payment[]> {
  await wait(500);
  return [...payments].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

// ---------- Overview ----------

export interface AdminStats {
  users: number;
  owners: number;
  turfs: number;
  bookings: number;
  revenue: number; // money kept (refunds not counted)
  refunded: number;
  bookingsByStatus: { status: BookingStatus; count: number }[];
  newestUsers: User[];
}

// GET /admin/stats
export async function getAdminStats(): Promise<AdminStats> {
  await wait(600);
  const sum = (list: Payment[]) => list.reduce((total, p) => total + p.amount, 0);
  const statuses: BookingStatus[] = ["pending", "paid", "approved", "completed", "cancelled"];
  return {
    users: users.length,
    owners: users.filter((u) => u.role === "owner").length,
    turfs: turfs.length,
    bookings: bookings.length,
    revenue: sum(payments.filter((p) => p.status === "succeeded")),
    refunded: sum(payments.filter((p) => p.status === "refunded")),
    bookingsByStatus: statuses.map((status) => ({
      status,
      count: bookings.filter((b) => b.status === status).length,
    })),
    newestUsers: [...users].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 4),
  };
}
