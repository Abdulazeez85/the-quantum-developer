
import "server-only";

import { ContactMessageStatus, ProjectStatus } from "@/generated/prisma/client";
import { prisma } from "@/lib/prisma";

export async function getAdminDashboardData() {
  const [
    totalProjects,
    publishedProjects,
    draftProjects,
    unreadMessages,
    activeServices,
    recentProjects,
    recentMessages,
  ] = await Promise.all([
    prisma.project.count(),

    prisma.project.count({
      where: {
        status: ProjectStatus.PUBLISHED,
      },
    }),

    prisma.project.count({
      where: {
        status: ProjectStatus.DRAFT,
      },
    }),

    prisma.contactMessage.count({
      where: {
        status: ContactMessageStatus.UNREAD,
      },
    }),

    prisma.service.count({
      where: {
        isActive: true,
      },
    }),

    prisma.project.findMany({
      take: 5,
      orderBy: {
        updatedAt: "desc",
      },
      select: {
        id: true,
        title: true,
        slug: true,
        status: true,
        featured: true,
        updatedAt: true,
      },
    }),

    prisma.contactMessage.findMany({
      take: 5,
      orderBy: {
        createdAt: "desc",
      },
      select: {
        id: true,
        name: true,
        email: true,
        subject: true,
        status: true,
        createdAt: true,
      },
    }),
  ]);

  return {
    stats: {
      totalProjects,
      publishedProjects,
      draftProjects,
      unreadMessages,
      activeServices,
    },
    recentProjects,
    recentMessages,
  };
}
