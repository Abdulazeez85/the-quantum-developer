
import "server-only";

import { Prisma } from "@/generated/prisma/client";
import { prisma } from "@/lib/prisma";

const publicProjectRelations = {
  images: {
    orderBy: {
      sortOrder: "asc" as const,
    },
  },
  categories: {
    include: {
      category: true,
    },
  },
  skills: {
    include: {
      skill: {
        include: {
          category: true,
        },
      },
    },
  },
} satisfies Prisma.ProjectInclude;

export async function getPublishedProjects() {
  return prisma.project.findMany({
    where: {
      status: "PUBLISHED",
    },
    include: publicProjectRelations,
    orderBy: [
      { sortOrder: "asc" },
      { createdAt: "desc" },
    ],
  });
}

export async function getFeaturedProjects(limit = 3) {
  return prisma.project.findMany({
    where: {
      status: "PUBLISHED",
      featured: true,
    },
    include: publicProjectRelations,
    orderBy: [
      { sortOrder: "asc" },
      { createdAt: "desc" },
    ],
    take: Math.max(1, Math.min(limit, 12)),
  });
}

export async function getPublishedProjectBySlug(slug: string) {
  return prisma.project.findFirst({
    where: {
      slug,
      status: "PUBLISHED",
    },
    include: publicProjectRelations,
  });
}
