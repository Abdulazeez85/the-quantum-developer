
import "server-only";

import { createHmac } from "node:crypto";

import { prisma } from "@/lib/prisma";

const MAX_SUBMISSIONS = 3;

const WINDOW_MINUTES = 15;

type RateLimitRow = {
  count: number;
};

export async function checkContactRateLimit(email: string) {
  const secret = process.env.BETTER_AUTH_SECRET;

  if (!secret) {
    throw new Error("Rate-limit signing secret is not configured.");
  }

  const normalizedEmail = email.trim().toLowerCase();

  const key = createHmac("sha256", secret)
    .update(normalizedEmail)
    .digest("hex");

  const rows = await prisma.$queryRaw<RateLimitRow[]>`
    INSERT INTO "ContactRateLimit" ("key", "count", "expiresAt")
    VALUES (
      ${key},
      1,
      NOW() + (${WINDOW_MINUTES} * INTERVAL '1 minute')
    )
    ON CONFLICT ("key")
    DO UPDATE SET
      "count" = CASE
        WHEN "ContactRateLimit"."expiresAt" <= NOW() THEN 1
        ELSE "ContactRateLimit"."count" + 1
      END,
      "expiresAt" = CASE
        WHEN "ContactRateLimit"."expiresAt" <= NOW()
          THEN NOW() + (${WINDOW_MINUTES} * INTERVAL '1 minute')
        ELSE "ContactRateLimit"."expiresAt"
      END
    RETURNING "count"
  `;

  return {
    allowed: rows[0].count <= MAX_SUBMISSIONS,
    remaining: Math.max(0, MAX_SUBMISSIONS - rows[0].count),
  };
}
