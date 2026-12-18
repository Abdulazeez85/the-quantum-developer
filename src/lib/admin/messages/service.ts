
import "server-only";

import { Prisma } from "@/generated/prisma/client";
import { ContactMessageStatus } from "@/generated/prisma/enums";

import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin/authorization";

export type MessageListFilters = {
  search?: string;
  status?: ContactMessageStatus | "ALL";
  page?: number;
  pageSize?: number;
};

export async function getMessages(
  filters: MessageListFilters = {},
) {
  await requireAdmin();

  const page = Math.max(1, filters.page ?? 1);
  const pageSize = Math.min(
    50,
    Math.max(1, filters.pageSize ?? 10),
  );

  const search = filters.search?.trim();

  const where: Prisma.ContactMessageWhereInput = {
    ...(filters.status && filters.status !== "ALL"
      ? { status: filters.status }
      : {}),
    ...(search
      ? {
          OR: [
            { name: { contains: search, mode: "insensitive" } },
            { email: { contains: search, mode: "insensitive" } },
            { subject: { contains: search, mode: "insensitive" } },
            { message: { contains: search, mode: "insensitive" } },
          ],
        }
      : {}),
  };

  const [messages, total] = await Promise.all([
    prisma.contactMessage.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
    prisma.contactMessage.count({ where }),
  ]);

  return {
    messages,
    total,
    page,
    pageSize,
    totalPages: Math.ceil(total / pageSize),
  };
}

export async function getMessageById(id: string) {
  await requireAdmin();

  return prisma.contactMessage.findUnique({
    where: { id },
  });
}

export async function updateMessageStatus(
  id: string,
  status: ContactMessageStatus,
) {
  await requireAdmin();

  return prisma.contactMessage.update({
    where: { id },
    data: { status },
  });
}


export async function markMessageAsRead(id: string) {
  await requireAdmin();

  const message = await prisma.contactMessage.findUnique({
    where: { id },
    select: { status: true },
  });

  if (!message || message.status !== "UNREAD") {
    return;
  }

  await prisma.contactMessage.update({
    where: { id },
    data: { status: "READ" },
  });
}