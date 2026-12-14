import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100, "Name is too long"),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9][0-9\s-]{6,18}$/, "Please enter a valid phone number"),
  businessName: z.string().trim().max(150, "Business name is too long"),
  selectedPlan: z.string().trim().max(120),
  message: z.string().trim().max(2000, "Message is too long"),
  // Hidden field a person leaves empty.
  trap: z.string().max(200),
});

export type ContactInput = z.infer<typeof contactSchema>;
