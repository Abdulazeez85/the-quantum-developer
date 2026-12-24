import "server-only";

import { prisma } from "@/lib/prisma";
import type { Prisma } from "@/generated/prisma/client";

import type {
  SiteSettingsFormValues,
} from "@/lib/admin/settings/validation";

export const DEFAULT_SITE_SETTINGS: SiteSettingsFormValues = {
  general: {
    siteName: "The Quantum Developer",
    tagline: "Software Engineering & Digital Solutions",
  },
  branding: {
    logoUrl: "",
    faviconUrl: "",
  },
  seo: {
    defaultTitle: "The Quantum Developer | Full-Stack Software Engineer",
    metaDescription:
      "The Quantum Developer builds modern websites, web applications, APIs, and business-focused digital solutions.",
    keywords:
      "Full-Stack Developer, Software Engineer, Web Development, Next.js, React, Nigeria",
    openGraphImageUrl: "",
  },
  footer: {
    description:
      "Building modern digital experiences and business-focused software solutions.",
copyrightText: "© {year} The Quantum Developer. All rights reserved.",  },
};

const SETTINGS_KEYS = {
  general: "general",
  branding: "branding",
  seo: "seo",
  footer: "footer",
} as const;

const SETTINGS_DESCRIPTIONS = {
  general: "General website identity and tagline.",
  branding: "Website logo and favicon configuration.",
  seo: "Default search engine and social sharing metadata.",
  footer: "Public website footer content.",
} as const;

export async function getSiteSettings(): Promise<SiteSettingsFormValues> {
  const records = await prisma.siteSetting.findMany({
    where: {
      key: {
        in: Object.values(SETTINGS_KEYS),
      },
    },
  });

  const settingsByKey = new Map(
    records.map((record) => [record.key, record.value]),
  );

  return {
    general: {
      ...DEFAULT_SITE_SETTINGS.general,
      ...readSetting(
        settingsByKey.get(SETTINGS_KEYS.general),
      ),
    },
    branding: {
      ...DEFAULT_SITE_SETTINGS.branding,
      ...readSetting(
        settingsByKey.get(SETTINGS_KEYS.branding),
      ),
    },
    seo: {
      ...DEFAULT_SITE_SETTINGS.seo,
      ...readSetting(settingsByKey.get(SETTINGS_KEYS.seo)),
    },
    footer: {
      ...DEFAULT_SITE_SETTINGS.footer,
      ...readSetting(
        settingsByKey.get(SETTINGS_KEYS.footer),
      ),
    },
  };
}

function readSetting(value: unknown): Record<string, string> {
  if (
    typeof value !== "object" ||
    value === null ||
    Array.isArray(value)
  ) {
    return {};
  }

  return Object.fromEntries(
    Object.entries(value).filter(
      ([, entry]) => typeof entry === "string",
    ),
  );
}

export async function updateSiteSettings(
  values: SiteSettingsFormValues,
) {
  const sections = [
    {
      key: SETTINGS_KEYS.general,
      description: SETTINGS_DESCRIPTIONS.general,
      value: values.general,
    },
    {
      key: SETTINGS_KEYS.branding,
      description: SETTINGS_DESCRIPTIONS.branding,
      value: values.branding,
    },
    {
      key: SETTINGS_KEYS.seo,
      description: SETTINGS_DESCRIPTIONS.seo,
      value: values.seo,
    },
    {
      key: SETTINGS_KEYS.footer,
      description: SETTINGS_DESCRIPTIONS.footer,
      value: values.footer,
    },
  ] as const;

  return prisma.$transaction(
    sections.map((section) =>
      prisma.siteSetting.upsert({
        where: {
          key: section.key,
        },
        create: {
          key: section.key,
          description: section.description,
          value: section.value as Prisma.InputJsonValue,
        },
        update: {
          description: section.description,
          value: section.value as Prisma.InputJsonValue,
        },
      }),
    ),
  );
}