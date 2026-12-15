
import "server-only";

import { Prisma } from "@/generated/prisma/client";

export function getProjectErrorMessage(error: unknown): string {
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    switch (error.code) {
      case "P2002":
        return "A project with this slug already exists.";

      case "P2025":
        return "The requested project could not be found.";

      case "P2003":
        return "This operation conflicts with an existing relationship.";

      default:
        return "A database error occurred while processing the project.";
    }
  }

  if (error instanceof Error) {
    return error.message;
  }

  return "An unexpected error occurred.";
}
