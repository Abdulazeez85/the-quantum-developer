"use server";

import { revalidatePath } from "next/cache";

import { requireAdmin } from "@/lib/admin/authorization";
import { updateSiteSettings } from "@/lib/admin/settings/service";
import { siteSettingsSchema } from "@/lib/admin/settings/validation";

export type SiteSettingsActionResult = {
  success: boolean;
  message: string;
};

export async function updateSiteSettingsAction(
  input: unknown,
): Promise<SiteSettingsActionResult> {
  await requireAdmin();

  const result = siteSettingsSchema.safeParse(input);

  if (!result.success) {
    return {
      success: false,
      message:
        result.error.issues[0]?.message ??
        "Invalid site settings.",
    };
  }

  try {
    await updateSiteSettings(result.data);

    revalidatePath("/admin");
    revalidatePath("/admin/settings");
    revalidatePath("/");
    revalidatePath("/projects");
    revalidatePath("/sitemap.xml");
    revalidatePath("/robots.txt");

    return {
      success: true,
      message: "Site settings updated successfully.",
    };
  } catch (error) {
    console.error("Site settings update failed:", error);

    return {
      success: false,
      message: "Unable to update site settings. Please try again.",
    };
  }
}