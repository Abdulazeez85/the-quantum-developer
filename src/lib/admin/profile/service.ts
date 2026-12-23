
import "server-only";

import { prisma } from "@/lib/prisma";

import type {
  ProfileFormValues,
  SocialLinksFormValues,
} from "@/lib/admin/profile/validation";

const PROFILE_ID = "main";

function normalizeOptionalValue(
  value: string | null | undefined,
) {
  return value?.trim() || null;
}

export async function getAdminProfile() {
  return prisma.profile.findUnique({
    where: {
      id: PROFILE_ID,
    },
    include: {
      socialLinks: {
        orderBy: {
          sortOrder: "asc",
        },
      },
    },
  });
}

export async function updateProfile(
  values: ProfileFormValues,
  socialLinks: SocialLinksFormValues,
) {
  const profileData = {
    name: values.name,
    headline: values.headline,
    bio: values.bio,
    email: normalizeOptionalValue(values.email),
    phone: normalizeOptionalValue(values.phone),
    location: normalizeOptionalValue(values.location),
    avatarUrl: normalizeOptionalValue(values.avatarUrl),
    resumeUrl: normalizeOptionalValue(values.resumeUrl),
  };

  const socialLinkData = socialLinks.map((link) => ({
    platform: link.platform.trim(),
    label: normalizeOptionalValue(link.label),
    url: link.url.trim(),
    sortOrder: link.sortOrder,
    isActive: link.isActive,
  }));

  return prisma.profile.upsert({
    where: {
      id: PROFILE_ID,
    },
    create: {
      id: PROFILE_ID,
      ...profileData,
      socialLinks: {
        create: socialLinkData,
      },
    },
    update: {
      ...profileData,
      socialLinks: {
        deleteMany: {},
        create: socialLinkData,
      },
    },
    include: {
      socialLinks: {
        orderBy: {
          sortOrder: "asc",
        },
      },
    },
  });
}
