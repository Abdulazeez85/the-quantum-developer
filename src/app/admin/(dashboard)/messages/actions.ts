
"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import { updateMessageStatus } from "@/lib/admin/messages/service";
import { ContactMessageStatus } from "@/generated/prisma/enums";

const updateStatusSchema = z.object({
  id: z.string().cuid(),
  status: z.nativeEnum(ContactMessageStatus),
});

export type MessageActionResult = {
  success: boolean;
  message: string;
};

export async function updateMessageStatusAction(
  input: unknown,
): Promise<MessageActionResult> {
  const parsed = updateStatusSchema.safeParse(input);

  if (!parsed.success) {
    return {
      success: false,
      message: "Invalid message status update.",
    };
  }

  try {
    await updateMessageStatus(
      parsed.data.id,
      parsed.data.status,
    );

    revalidatePath("/admin");
    revalidatePath("/admin/messages");
    revalidatePath(`/admin/messages/${parsed.data.id}`);

    return {
      success: true,
      message: "Message status updated successfully.",
    };
  } catch (error) {
    console.error("Message status update failed:", error);

    return {
      success: false,
      message: "Unable to update message status.",
    };
  }
}
