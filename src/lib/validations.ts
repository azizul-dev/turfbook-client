// Form rules (zod). The same rules will be used on the server, so client and server agree.
import { z } from "zod";

export const loginSchema = z.object({
  email: z.email("Enter a valid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const registerSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters"),
  email: z.email("Enter a valid email"),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters")
    .regex(/[A-Z]/, "Add at least one capital letter")
    .regex(/[0-9]/, "Add at least one number"),
  // Admin is never chosen here. Only an admin can make someone an admin.
  role: z.enum(["customer", "owner"]),
});

// TypeScript types made from the rules above, used by the forms
export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
