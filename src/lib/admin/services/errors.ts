
import "server-only";

import { Prisma } from "@/generated/prisma/client";

export function getServiceErrorMessage(error: unknown): string {
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    switch (error.code) {
      case "P2002":
        return "A service with this slug already exists.";

      case "P2025":
        return "The requested service could not be found.";

      default:
        return "A database error occurred while processing the service.";
    }
  }

  if (error instanceof Error) {
    return error.message;
  }

  return "An unexpected error occurred.";
}
