// Every admin call to the server lives here.
// On the server all of these are behind verifyToken + verifyAdmin.
import { api } from "@/lib/api";
import type { Booking, BookingStatus, Payment, Role, User, UserStatus } from "@/types";

export interface UserQuery {
  search?: string;
  role?: Role | "all";
}

// GET /api/admin/users?search=&role=
export async function getUsers({ search = "", role = "all" }: UserQuery): Promise<User[]> {
  const params = new URLSearchParams({ search, role });
  const { users } = await api<{ users: User[] }>(`/admin/users?${params.toString()}`);
  return users;
}

// PATCH /api/admin/users/:id/role  (the server refuses changes to your own account)
export async function updateUserRole(userId: string, role: Role): Promise<void> {
  await api(`/admin/users/${userId}/role`, { method: "PATCH", body: { role } });
}

// PATCH /api/admin/users/:id/status  (a blocked user can't log in or call any private API)
export async function updateUserStatus(userId: string, status: UserStatus): Promise<void> {
  await api(`/admin/users/${userId}/status`, { method: "PATCH", body: { status } });
}

// GET /api/admin/bookings
export async function getAllBookings(): Promise<Booking[]> {
  const { bookings } = await api<{ bookings: Booking[] }>("/admin/bookings");
  return bookings;
}

// GET /api/admin/payments
export async function getAllPayments(): Promise<Payment[]> {
  const { payments } = await api<{ payments: Payment[] }>("/admin/payments");
  return payments;
}

// Numbers for the admin overview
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

// GET /api/admin/stats
export async function getAdminStats(): Promise<AdminStats> {
  return api<AdminStats>("/admin/stats");
}
