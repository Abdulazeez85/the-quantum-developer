
"use server";

import { revalidatePath } from "next/cache";

import { requireAdmin } from "@/lib/admin/authorization";
import { updateProfile } from "@/lib/admin/profile/service";

import {
  profileSchema,
  socialLinksSchema,
} from "@/lib/admin/profile/validation";

export type ProfileActionResult = {
  success: boolean;
  message: string;
};

export async function updateProfileAction(
  input: unknown,
): Promise<ProfileActionResult> {
  await requireAdmin();

  if (
    typeof input !== "object" ||
    input === null ||
    !("profile" in input) ||
    !("socialLinks" in input)
  ) {
    return {
      success: false,
      message: "Invalid profile data.",
    };
  }

  const profileResult = profileSchema.safeParse(input.profile);
  const socialLinksResult = socialLinksSchema.safeParse(
    input.socialLinks,
  );

  if (!profileResult.success || !socialLinksResult.success) {
    return {
      success: false,
      message:
        profileResult.error?.issues[0]?.message ??
        socialLinksResult.error?.issues[0]?.message ??
        "Invalid profile data.",
    };
  }

  try {
    await updateProfile(
      profileResult.data,
      socialLinksResult.data,
    );

    revalidatePath("/admin");
    revalidatePath("/admin/profile");
    revalidatePath("/");

    return {
      success: true,
      message: "Profile updated successfully.",
    };
  } catch (error) {
    console.error("Profile update failed:", error);

    return {
      success: false,
      message: "Unable to update profile. Please try again.",
    };
  }
}
