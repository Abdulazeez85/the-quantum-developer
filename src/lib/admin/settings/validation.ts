import { z } from "zod";

const optionalHttpsUrl = z.string().trim().refine(
  (value) => {
    if (value === "") return true;

    try {
      const url = new URL(value);

      return (
        url.protocol === "https:" &&
        url.hostname.length > 0
      );
    } catch {
      return false;
    }
  },
  "Enter a valid HTTPS URL.",
);

export const generalSettingsSchema = z.object({
  siteName: z.string().trim().min(2).max(120),
  tagline: z.string().trim().max(200),
});

export const brandingSettingsSchema = z.object({
  logoUrl: optionalHttpsUrl,
  faviconUrl: optionalHttpsUrl,
});

export const seoSettingsSchema = z.object({
  defaultTitle: z.string().trim().min(2).max(160),
  metaDescription: z.string().trim().max(320),
  keywords: z.string().trim().max(1000),
  openGraphImageUrl: optionalHttpsUrl,
});

export const footerSettingsSchema = z.object({
  description: z.string().trim().max(500),
  copyrightText: z.string().trim().max(200),
});

export const siteSettingsSchema = z.object({
  general: generalSettingsSchema,
  branding: brandingSettingsSchema,
  seo: seoSettingsSchema,
  footer: footerSettingsSchema,
});

export type GeneralSettings = z.infer<
  typeof generalSettingsSchema
>;

export type BrandingSettings = z.infer<
  typeof brandingSettingsSchema
>;

export type SeoSettings = z.infer<
  typeof seoSettingsSchema
>;

export type FooterSettings = z.infer<
  typeof footerSettingsSchema
>;

export type SiteSettingsFormValues = z.infer<
  typeof siteSettingsSchema
>;