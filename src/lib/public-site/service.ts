
import "server-only";

import { prisma } from "@/lib/prisma";

export async function getPublicProfile() {
  return prisma.profile.findUnique({
    where: {
      id: "main",
    },
    include: {
      socialLinks: {
        where: {
          isActive: true,
        },
        orderBy: {
          sortOrder: "asc",
        },
      },
    },
  });
}

export async function getActiveServices() {
  return prisma.service.findMany({
    where: {
      isActive: true,
    },
    orderBy: [
      {
        sortOrder: "asc",
      },
      {
        createdAt: "desc",
      },
    ],
  });
}

export async function getFeaturedSkills() {
  return prisma.skill.findMany({
    where: {
      isFeatured: true,
    },
    include: {
      category: true,
    },
    orderBy: [
      {
        sortOrder: "asc",
      },
      {
        name: "asc",
      },
    ],
  });
}
