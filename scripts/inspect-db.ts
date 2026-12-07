
import "dotenv/config";
import { PrismaNeon } from "@prisma/adapter-neon";
import { PrismaClient } from "../src/generated/prisma/client";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL is not configured.");
}

const adapter = new PrismaNeon({ connectionString });
const prisma = new PrismaClient({ adapter });

async function main() {
  const tables = await prisma.$queryRaw<
    Array<{ table_name: string }>
  >`
    SELECT table_name::text AS table_name
FROM information_schema.tables
WHERE table_schema = 'public'
  AND table_type = 'BASE TABLE'
ORDER BY table_name;
  `;

  console.log("\nDatabase tables:");
  console.table(tables);

  console.log(`\nTotal tables: ${tables.length}`);
}

main()
  .catch((error) => {
    console.error("Database inspection failed.");
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
