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

// Add / edit turf form (owner)
export const facilityOptions = [
  "Floodlights",
  "Changing room",
  "Parking",
  "Drinking water",
  "Washroom",
  "Cafe",
  "Seating",
  "Nets",
  "Equipment",
  "Indoor",
  "AC",
  "Ball rental",
  "Racket rental",
  "Scoreboard",
];

export const turfSchema = z
  .object({
    name: z.string().trim().min(3, "Name must be at least 3 characters").max(60, "Keep the name under 60 characters"),
    category: z.enum(["Football", "Cricket", "Badminton"], "Choose a sport"),
    area: z.string().trim().min(2, "Enter the area, e.g. Mirpur"),
    address: z.string().trim().min(8, "Enter the full address"),
    pricePerHour: z
      .number("Enter a price")
      .int("Use a whole number")
      .min(500, "Price must be at least ৳500")
      .max(20000, "Price can't be more than ৳20,000"),
    openHour: z.number().int().min(0).max(23),
    closeHour: z.number().int().min(1).max(24),
    image: z.url("Enter a valid image link (https://...)").startsWith("https://", "Use a secure image link that starts with https://"),
    description: z.string().trim().min(20, "Write at least 20 characters").max(500, "Keep it under 500 characters"),
    facilities: z.array(z.string()).min(1, "Pick at least one facility"),
  })
  // A rule that needs two fields: closing time must be after opening time
  .refine((data) => data.closeHour > data.openHour, {
    message: "Closing time must be after opening time",
    path: ["closeHour"],
  });

export type TurfInput = z.infer<typeof turfSchema>;
