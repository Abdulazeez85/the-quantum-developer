
"use server";

import { revalidatePath } from "next/cache";

import { createContactMessage } from "@/lib/contact/service";
import { contactMessageSchema } from "@/lib/contact/validation";
import { sendContactNotification } from "@/lib/contact/email";
import { checkContactRateLimit } from "@/lib/contact/rate-limit";

export type ContactActionResult = {
  success: boolean;
  message: string;
};

export async function submitContactMessageAction(
  input: unknown,
): Promise<ContactActionResult> {
  if (
    typeof input !== "object" ||
    input === null ||
    Array.isArray(input)
  ) {
    return {
      success: false,
      message: "Invalid submission. Please check your details.",
    };
  }

  const data = input as Record<string, unknown>;

  // Honeypot field to catch basic automated submissions.
  if (
    typeof data.website === "string" &&
    data.website.trim() !== ""
  ) {
    return {
      success: true,
      message: "Your message has been sent successfully.",
    };
  }

  const parsed = contactMessageSchema.safeParse(data);

  if (!parsed.success) {
    return {
      success: false,
      message:
        parsed.error.issues[0]?.message ??
        "Please check your submission.",
    };
  }

  // Enforce the submission limit before saving the message.
  try {
    const rateLimit = await checkContactRateLimit(parsed.data.email);

    if (!rateLimit.allowed) {
      return {
        success: false,
        message:
          "You've reached the submission limit. Please try again in 15 minutes.",
      };
    }
  } catch (error) {
    console.error("Contact rate-limit check failed:", error);

    return {
      success: false,
      message:
        "We couldn't process your message right now. Please try again later.",
    };
  }

  try {
    // Save the message first so email failures never lose enquiries.
    await createContactMessage(parsed.data);

    // Attempt email notification independently.
    try {
      await sendContactNotification(parsed.data);
    } catch (emailError) {
      console.error(
        "Contact notification email failed:",
        emailError,
      );
    }

    revalidatePath("/admin");

    return {
      success: true,
      message: "Your message has been sent successfully.",
    };
  } catch (error) {
    console.error("Contact message submission failed:", error);

    return {
      success: false,
      message:
        "We couldn't send your message. Please try again later.",
    };
  }
}
