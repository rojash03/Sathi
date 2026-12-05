import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient, type Prisma } from "@prisma/client";
import { logger } from "../core/logger/logger.js";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL must be configured before using Prisma");
}

const adapter = new PrismaPg({ connectionString });

export const prisma = new PrismaClient({ adapter });

export async function connectDatabase() {
  await prisma.$connect();
  logger.info("Database connected");
}

void connectDatabase().catch((error: unknown) => {
  logger.error({ err: error }, "Failed to connect to database");
  process.exitCode = 1;
});

export type Tx = Prisma.TransactionClient;
