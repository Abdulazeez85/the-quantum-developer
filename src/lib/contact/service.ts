
import "server-only";

import { prisma } from "@/lib/prisma";
import type { ContactMessageInput } from "@/lib/contact/validation";

export async function createContactMessage(
  data: ContactMessageInput,
) {
  return prisma.contactMessage.create({
    data: {
      name: data.name,
      email: data.email,
      subject: data.subject || null,
      message: data.message,
    },
    select: {
      id: true,
      createdAt: true,
    },
  });
}
