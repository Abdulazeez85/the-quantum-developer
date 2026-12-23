
import "server-only";

import { Prisma } from "@/generated/prisma/client";

import { prisma } from "@/lib/prisma";

import type { ServiceFormValues } from "@/lib/admin/services/validation";

export type ServiceListFilters = {
  search?: string;
  status?: "ACTIVE" | "INACTIVE" | "ALL";
  page?: number;
  pageSize?: number;
};

export async function getServices(
  filters: ServiceListFilters = {},
) {
  const page = Math.max(1, filters.page ?? 1);
  const pageSize = Math.min(
    50,
    Math.max(1, filters.pageSize ?? 10),
  );

  const search = filters.search?.trim();

  const where: Prisma.ServiceWhereInput = {
    ...(filters.status === "ACTIVE"
      ? { isActive: true }
      : filters.status === "INACTIVE"
        ? { isActive: false }
        : {}),
    ...(search
      ? {
          OR: [
            {
              title: {
                contains: search,
                mode: "insensitive",
              },
            },
            {
              slug: {
                contains: search,
                mode: "insensitive",
              },
            },
            {
              description: {
                contains: search,
                mode: "insensitive",
              },
            },
          ],
        }
      : {}),
  };

  const [services, total] = await Promise.all([
    prisma.service.findMany({
      where,
      orderBy: [
        { sortOrder: "asc" },
        { createdAt: "desc" },
      ],
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
    prisma.service.count({ where }),
  ]);

  return {
    services,
    total,
    page,
    pageSize,
    totalPages: Math.ceil(total / pageSize),
  };
}

export async function getServiceById(id: string) {
  return prisma.service.findUnique({
    where: { id },
  });
}

export async function createService(
  values: ServiceFormValues,
) {
  return prisma.service.create({
    data: {
      title: values.title,
      slug: values.slug,
      description: values.description,
      icon: values.icon || null,
      sortOrder: values.sortOrder,
      isActive: values.isActive,
    },
  });
}

export async function updateService(
  id: string,
  values: ServiceFormValues,
) {
  return prisma.$transaction(async (tx) => {
    const existingService = await tx.service.findUnique({
      where: { id },
      select: { id: true },
    });

    if (!existingService) {
      throw new Error("Service not found.");
    }

    const slugConflict = await tx.service.findFirst({
      where: {
        slug: values.slug,
        NOT: { id },
      },
      select: { id: true },
    });

    if (slugConflict) {
      throw new Error("A service with this slug already exists.");
    }

    return tx.service.update({
      where: { id },
      data: {
        title: values.title,
        slug: values.slug,
        description: values.description,
        icon: values.icon || null,
        sortOrder: values.sortOrder,
        isActive: values.isActive,
      },
    });
  });
}

export async function deleteService(id: string) {
  const existingService = await prisma.service.findUnique({
    where: { id },
    select: { id: true },
  });

  if (!existingService) {
    throw new Error("Service not found.");
  }

  return prisma.service.delete({
    where: { id },
  });
}

export async function updateServiceStatus(
  id: string,
  isActive: boolean,
) {
  const existingService = await prisma.service.findUnique({
    where: { id },
    select: { id: true },
  });

  if (!existingService) {
    throw new Error("Service not found.");
  }

  return prisma.service.update({
    where: { id },
    data: { isActive },
  });
}

export async function updateServiceOrder(
  id: string,
  sortOrder: number,
) {
  if (!Number.isSafeInteger(sortOrder) || sortOrder < 0) {
    throw new Error("Invalid service order.");
  }

  const existingService = await prisma.service.findUnique({
    where: { id },
    select: { id: true },
  });

  if (!existingService) {
    throw new Error("Service not found.");
  }

  return prisma.service.update({
    where: { id },
    data: { sortOrder },
  });
}
