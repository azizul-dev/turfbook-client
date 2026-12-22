// Demo data. Used until the backend is ready, then moved to the database as seed data.
import type { User } from "@/types";

export const users: User[] = [
  {
    _id: "u1",
    name: "Admin TurfBook",
    email: "admin@turfbook.com",
    photo: "https://i.pravatar.cc/150?img=12",
    role: "admin",
    status: "active",
    createdAt: "2026-11-01",
  },
  {
    _id: "u2",
    name: "Rakib Hasan",
    email: "rakib.owner@turfbook.com",
    photo: "https://i.pravatar.cc/150?img=33",
    role: "owner",
    status: "active",
    createdAt: "2026-11-05",
  },
  {
    _id: "u3",
    name: "Nusrat Jahan",
    email: "nusrat.owner@turfbook.com",
    photo: "https://i.pravatar.cc/150?img=47",
    role: "owner",
    status: "active",
    createdAt: "2026-11-08",
  },
  {
    _id: "u4",
    name: "Tanvir Ahmed",
    email: "tanvir@gmail.com",
    photo: "https://i.pravatar.cc/150?img=15",
    role: "customer",
    status: "active",
    createdAt: "2026-11-20",
  },
  {
    _id: "u5",
    name: "Sadia Islam",
    email: "sadia@gmail.com",
    photo: "https://i.pravatar.cc/150?img=45",
    role: "customer",
    status: "active",
    createdAt: "2026-12-02",
  },
  {
    _id: "u6",
    name: "Imran Khan",
    email: "imran@gmail.com",
    photo: "https://i.pravatar.cc/150?img=59",
    role: "customer",
    status: "blocked",
    createdAt: "2026-12-10",
  },
];
