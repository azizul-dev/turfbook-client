// Every auth call to the server lives here.
// Right now it uses demo data. When the backend is ready, only this file changes
// (each function will call the API instead), and no page needs to change.
import { users } from "@/data/users";
import type { User } from "@/types";
import type { LoginInput, RegisterInput } from "@/lib/validations";
import { clearSession, saveSession } from "@/lib/session";

// Password for every demo account
export const DEMO_PASSWORD = "Demo@123";

// Wait a little, like a real network request
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function loginUser(data: LoginInput): Promise<User> {
  await wait(800);
  const user = users.find((u) => u.email === data.email);

  if (!user || data.password !== DEMO_PASSWORD) {
    throw new Error("Wrong email or password");
  }
  if (user.status === "blocked") {
    throw new Error("Your account is blocked. Please contact support.");
  }
  saveSession(user); // the real server will set the JWT cookie here
  return user;
}

export async function registerUser(data: RegisterInput): Promise<User> {
  await wait(800);
  if (users.some((u) => u.email === data.email)) {
    throw new Error("An account with this email already exists");
  }
  const user: User = {
    _id: `u${users.length + 1}`,
    name: data.name,
    email: data.email,
    photo: "",
    role: data.role,
    status: "active",
    createdAt: new Date().toISOString(),
  };
  users.push(user); // demo: so the admin can see the new account
  saveSession(user);
  return user;
}

export async function loginWithGoogle(): Promise<User> {
  await wait(800);
  // Demo: Google login signs in as a customer. The real version uses Google sign-in.
  const user = users.find((u) => u.role === "customer")!;
  saveSession(user);
  return user;
}

export async function logoutUser(): Promise<void> {
  // The real server will clear the JWT cookie here
  clearSession();
}
