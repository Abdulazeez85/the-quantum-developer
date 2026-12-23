
"use server";

import { revalidatePath } from "next/cache";

import { requireAdmin } from "@/lib/admin/authorization";
import {
  createService,
  deleteService,
  updateService,
  updateServiceOrder,
  updateServiceStatus,
} from "@/lib/admin/services/service";
import { getServiceErrorMessage } from "@/lib/admin/services/errors";
import {
  serviceIdSchema,
  serviceOrderSchema,
  serviceSchema,
  serviceStatusSchema,
} from "@/lib/admin/services/validation";

export type ServiceActionResult = {
  success: boolean;
  message: string;
};

function revalidateServicePaths() {
  revalidatePath("/admin");
  revalidatePath("/admin/services");
  revalidatePath("/");
}

export async function createServiceAction(
  input: unknown,
): Promise<ServiceActionResult> {
  await requireAdmin();

  const parsed = serviceSchema.safeParse(input);

  if (!parsed.success) {
    return {
      success: false,
      message: parsed.error.issues[0]?.message ?? "Invalid service details.",
    };
  }

  try {
    await createService(parsed.data);
    revalidateServicePaths();

    return {
      success: true,
      message: "Service created successfully.",
    };
  } catch (error) {
    return {
      success: false,
      message: getServiceErrorMessage(error),
    };
  }
}

export async function updateServiceAction(
  input: unknown,
): Promise<ServiceActionResult> {
  await requireAdmin();

  if (
    typeof input !== "object" ||
    input === null ||
    !("id" in input)
  ) {
    return {
      success: false,
      message: "A valid service ID is required.",
    };
  }

  const idResult = serviceIdSchema.safeParse({
    id: input.id,
  });

  if (!idResult.success) {
    return {
      success: false,
      message: "A valid service ID is required.",
    };
  }

  const parsed = serviceSchema.safeParse(input);

  if (!parsed.success) {
    return {
      success: false,
      message: parsed.error.issues[0]?.message ?? "Invalid service details.",
    };
  }

  try {
    await updateService(idResult.data.id, parsed.data);
    revalidateServicePaths();

    return {
      success: true,
      message: "Service updated successfully.",
    };
  } catch (error) {
    return {
      success: false,
      message: getServiceErrorMessage(error),
    };
  }
}

export async function deleteServiceAction(
  input: unknown,
): Promise<ServiceActionResult> {
  await requireAdmin();

  const parsed = serviceIdSchema.safeParse(input);

  if (!parsed.success) {
    return {
      success: false,
      message: "A valid service ID is required.",
    };
  }

  try {
    await deleteService(parsed.data.id);
    revalidateServicePaths();

    return {
      success: true,
      message: "Service deleted successfully.",
    };
  } catch (error) {
    return {
      success: false,
      message: getServiceErrorMessage(error),
    };
  }
}

export async function updateServiceStatusAction(
  input: unknown,
): Promise<ServiceActionResult> {
  await requireAdmin();

  const parsed = serviceStatusSchema.safeParse(input);

  if (!parsed.success) {
    return {
      success: false,
      message: "Invalid service status details.",
    };
  }

  try {
    await updateServiceStatus(
      parsed.data.id,
      parsed.data.isActive,
    );
    revalidateServicePaths();

    return {
      success: true,
      message: "Service status updated successfully.",
    };
  } catch (error) {
    return {
      success: false,
      message: getServiceErrorMessage(error),
    };
  }
}

export async function updateServiceOrderAction(
  input: unknown,
): Promise<ServiceActionResult> {
  await requireAdmin();

  const parsed = serviceOrderSchema.safeParse(input);

  if (!parsed.success) {
    return {
      success: false,
      message: "Invalid service order details.",
    };
  }

  try {
    await updateServiceOrder(
      parsed.data.id,
      parsed.data.sortOrder,
    );
    revalidateServicePaths();

    return {
      success: true,
      message: "Service display order updated successfully.",
    };
  } catch (error) {
    return {
      success: false,
      message: getServiceErrorMessage(error),
    };
  }
}
