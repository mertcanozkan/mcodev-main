import { PrismaClient } from "@prisma/client";

// Prevent multiple instances of PrismaClient in development (hot reload)
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

// DATABASE_URL is read from environment by Prisma via the schema datasource block.
// Ensure DATABASE_URL is set in your .env file — see .env.example for the format.
export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}

export default prisma;
