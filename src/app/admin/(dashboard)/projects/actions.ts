
"use server";

import { revalidatePath } from "next/cache";

import { requireAdmin } from "@/lib/admin/authorization";
import { getProjectErrorMessage } from "@/lib/admin/projects/errors";
import {
  createProject,
  updateProject,
  deleteProject,
  updateProjectStatus,
  updateProjectFeatured,
  updateProjectOrder,
  cleanupUnusedProjectImages,
} from "@/lib/admin/projects/service";

import {
  projectSchema,
  projectIdSchema,
  projectStatusSchema,
  projectFeaturedSchema,
  projectOrderSchema,
} from "@/lib/admin/projects/validation";

export type ProjectActionResult = {
  success: boolean;
  message: string;
};

function revalidateProjectPaths() {
  revalidatePath("/admin");
  revalidatePath("/admin/projects");
  revalidatePath("/");
  revalidatePath("/projects");
}

export async function createProjectAction(
  input: unknown,
): Promise<ProjectActionResult> {
  await requireAdmin();

  const parsed = projectSchema.safeParse(input);

  if (!parsed.success) {
    return {
      success: false,
      message: parsed.error.issues[0]?.message ?? "Invalid project data.",
    };
  }

  try {
    await createProject(parsed.data);
    revalidateProjectPaths();

    return {
      success: true,
      message: "Project created successfully.",
    };
  } catch (error) {
    return {
      success: false,
      message: getProjectErrorMessage(error),
    };
  }
}

export async function updateProjectAction(
  input: unknown,
): Promise<ProjectActionResult> {
  await requireAdmin();

  if (
    typeof input !== "object" ||
    input === null ||
    !("id" in input)
  ) {
    return {
      success: false,
      message: "Invalid project data.",
    };
  }

  const idResult = projectIdSchema.safeParse({
    id: input.id,
  });

  const projectResult = projectSchema.safeParse(input);

  if (!idResult.success || !projectResult.success) {
    return {
      success: false,
      message:
        projectResult.error?.issues[0]?.message ??
        "Invalid project data.",
    };
  }

  try {
    const result = await updateProject(
  idResult.data.id,
  projectResult.data,
);

await cleanupUnusedProjectImages(
  result.previousImagePublicIds,
);

revalidateProjectPaths();

    return {
      success: true,
      message: "Project updated successfully.",
    };
  } catch (error) {
    return {
      success: false,
      message: getProjectErrorMessage(error),
    };
  }
}

export async function cleanupProjectImagesAction(
  input: unknown,
): Promise<ProjectActionResult> {
  await requireAdmin();

  if (
    !Array.isArray(input) ||
    input.length > 20 ||
    !input.every(
      (publicId): publicId is string =>
        typeof publicId === "string" &&
        publicId.length <= 255 &&
        publicId.startsWith("quantum-developer/projects/"),
    )
  ) {
    return {
      success: false,
      message: "Invalid image cleanup request.",
    };
  }

  try {
    await cleanupUnusedProjectImages(input);

    return {
      success: true,
      message: "Unused images cleaned up successfully.",
    };
  } catch (error) {
    console.error("Project image cleanup failed:", error);

    return {
      success: false,
      message: "Unable to clean up unused images.",
    };
  }
}

export async function deleteProjectAction(
  input: unknown,
): Promise<ProjectActionResult> {
  await requireAdmin();

  const parsed = projectIdSchema.safeParse(input);

  if (!parsed.success) {
    return {
      success: false,
      message: "Invalid project ID.",
    };
  }

  try {
    const result = await deleteProject(parsed.data.id);

await cleanupUnusedProjectImages(
  result.previousImagePublicIds,
);

revalidateProjectPaths(); 

    return {
      success: true,
      message: "Project deleted successfully.",
    };
  } catch (error) {
    return {
      success: false,
      message: getProjectErrorMessage(error),
    };
  }
}

export async function updateProjectStatusAction(
  input: unknown,
): Promise<ProjectActionResult> {
  await requireAdmin();

  const parsed = projectStatusSchema.safeParse(input);

  if (!parsed.success) {
    return {
      success: false,
      message: "Invalid project status data.",
    };
  }

  try {
    await updateProjectStatus(parsed.data.id, parsed.data.status);
    revalidateProjectPaths();

    return {
      success: true,
      message: "Project status updated successfully.",
    };
  } catch (error) {
    return {
      success: false,
      message: getProjectErrorMessage(error),
    };
  }
}

export async function updateProjectFeaturedAction(
  input: unknown,
): Promise<ProjectActionResult> {
  await requireAdmin();

  const parsed = projectFeaturedSchema.safeParse(input);

  if (!parsed.success) {
    return {
      success: false,
      message: "Invalid featured-project data.",
    };
  }

  try {
    await updateProjectFeatured(
      parsed.data.id,
      parsed.data.featured,
    );

    revalidateProjectPaths();

    return {
      success: true,
      message: "Featured status updated successfully.",
    };
  } catch (error) {
    return {
      success: false,
      message: getProjectErrorMessage(error),
    };
  }
}

export async function updateProjectOrderAction(
  input: unknown,
): Promise<ProjectActionResult> {
  await requireAdmin();

  const parsed = projectOrderSchema.safeParse(input);

  if (!parsed.success) {
    return {
      success: false,
      message: "Invalid project ordering data.",
    };
  }

  try {
    await updateProjectOrder(
      parsed.data.id,
      parsed.data.sortOrder,
    );

    revalidateProjectPaths();

    return {
      success: true,
      message: "Project order updated successfully.",
    };
  } catch (error) {
    return {
      success: false,
      message: getProjectErrorMessage(error),
    };
  }
}
