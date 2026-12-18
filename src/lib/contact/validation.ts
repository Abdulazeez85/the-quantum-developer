
import { z } from "zod";

export const contactMessageSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must contain at least 2 characters.")
    .max(100, "Name cannot exceed 100 characters."),

  email: z
    .string()
    .trim()
    .email("Enter a valid email address.")
    .max(254, "Email address is too long."),

  subject: z
    .string()
    .trim()
    .max(150, "Subject cannot exceed 150 characters.")
    .optional()
    .or(z.literal("")),

  message: z
    .string()
    .trim()
    .min(20, "Message must contain at least 20 characters.")
    .max(5000, "Message cannot exceed 5000 characters."),
});

export type ContactMessageInput = z.infer<
  typeof contactMessageSchema
>;
