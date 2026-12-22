// All shared TypeScript types live here.
// The backend (MongoDB) will return data in the same shape.

export type Role = "customer" | "owner" | "admin";

export type UserStatus = "active" | "blocked";

export interface User {
  _id: string;
  name: string;
  email: string;
  photo: string;
  role: Role;
  status: UserStatus;
  createdAt: string;
}

export type TurfCategory = "Football" | "Cricket" | "Badminton";

export interface Turf {
  _id: string;
  name: string;
  category: TurfCategory;
  area: string; // e.g. "Mirpur"
  address: string;
  pricePerHour: number; // in BDT
  openHour: number; // 24-hour clock, 6 = 6 AM
  closeHour: number; // 23 = 11 PM
  image: string;
  description: string;
  facilities: string[];
  rating: number;
  ownerId: string;
}

// Pending -> Paid -> Approved -> Completed, or Cancelled
export type BookingStatus = "pending" | "paid" | "approved" | "completed" | "cancelled";

export interface Booking {
  _id: string;
  turfId: string;
  turfName: string;
  customerId: string;
  customerName: string;
  date: string; // "2026-12-28"
  startHour: number; // one booking = one hour, 18 = 6 PM to 7 PM
  amount: number;
  status: BookingStatus;
  createdAt: string;
}

export type PaymentStatus = "succeeded" | "refunded";

export interface Payment {
  _id: string;
  bookingId: string;
  customerName: string;
  turfName: string;
  amount: number;
  transactionId: string;
  status: PaymentStatus;
  createdAt: string;
}
