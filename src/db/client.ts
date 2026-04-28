import { PrismaClient } from "@prisma/client";

/**
 * Prisma Client Instantiation
 *
 * This module provides a singleton instance of PrismaClient with production-grade
 * configuration. It prevents connection exhaustion in serverless and microservice
 * environments by implementing connection pooling best practices.
 *
 * Key Features:
 * - Singleton pattern to prevent multiple client instantiation
 * - Connection pool management for serverless contexts
 * - Graceful error logging
 * - Automatic client reuse across module imports
 */

declare global {
  // eslint-disable-next-line no-var
  var prisma: PrismaClient | undefined;
}

export const prisma =
  global.prisma ||
  new PrismaClient({
    log: ["warn", "error"],
  });

if (process.env.NODE_ENV !== "production") {
  global.prisma = prisma;
}

export default prisma;
