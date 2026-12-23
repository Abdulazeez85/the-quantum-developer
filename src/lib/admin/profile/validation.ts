
import { z } from "zod";

const optionalUrl = z
  .string()
  .trim()
  .refine(
    (value) => value === "" || /^https:\/\/.+/i.test(value),
    "Enter a valid HTTPS URL.",
  )
  .nullable()
  .optional();


export const profileSchema = z.object({
  name: z.string().trim().min(2).max(120),
  headline: z.string().trim().min(5).max(200),
  bio: z.string().trim().min(20).max(5000),
  email: z.email().nullable().optional().or(z.literal("")),
  phone: z.string().trim().max(40).nullable().optional(),
  location: z.string().trim().max(160).nullable().optional(),
  avatarUrl: optionalUrl,
  resumeUrl: optionalUrl,
});

export const socialLinkSchema = z.object({
  platform: z.string().trim().min(2).max(40),
  label: z.string().trim().max(80).nullable().optional(),
  url: z.url().refine(
    (value) => value.startsWith("https://"),
    "Social links must use HTTPS.",
  ),
  sortOrder: z.number().int().min(0).max(100000),
  isActive: z.boolean(),
});

export const socialLinksSchema = z
  .array(socialLinkSchema)
  .max(20)
  .superRefine((links, ctx) => {
    const platforms = links.map((link) =>
      link.platform.toLowerCase(),
    );

    if (new Set(platforms).size !== platforms.length) {
      ctx.addIssue({
        code: "custom",
        message: "Duplicate social platforms are not allowed.",
      });
    }
  });

export type ProfileFormValues = z.infer<typeof profileSchema>;
export type SocialLinkFormValues = z.infer<typeof socialLinkSchema>;
export type SocialLinksFormValues = z.infer<typeof socialLinksSchema>;
