
import { z } from "zod";

export const serviceSchema = z.object({
  title: z
    .string()
    .trim()
    .min(2, "Service title must contain at least 2 characters.")
    .max(120, "Service title cannot exceed 120 characters."),

  slug: z
    .string()
    .trim()
    .min(2, "Slug must contain at least 2 characters.")
    .max(140)
    .regex(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      "Use lowercase letters, numbers and hyphens only.",
    ),

  description: z
    .string()
    .trim()
    .min(10, "Description must contain at least 10 characters.")
    .max(2000, "Description cannot exceed 2,000 characters."),

  icon: z
    .enum([
      "code",
      "ecommerce",
      "dashboard",
      "website",
      "api",
      "seo",
    ])
    .nullable()
    .optional(),

  sortOrder: z.number().int().min(0).max(100000),

  isActive: z.boolean(),
});

export const serviceIdSchema = z.object({
  id: z.cuid(),
});

export const serviceStatusSchema = z.object({
  id: z.cuid(),
  isActive: z.boolean(),
});

export const serviceOrderSchema = z.object({
  id: z.cuid(),
  sortOrder: z.number().int().min(0).max(100000),
});

export type ServiceFormValues = z.infer<typeof serviceSchema>;
