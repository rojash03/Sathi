import "dotenv/config";
import type { Server } from "node:http";
import app from "./app.js";
import { prisma } from "./config/database.js";
import { logger } from "./core/logger/logger.js";

const port = Number(process.env.PORT ?? 5000);

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error("PORT must be an integer between 1 and 65535");
}

const server = app.listen(port, () => {
  logger.info({ port }, "Sathi API listening");
});

server.on("error", (error) => {
  logger.error({ err: error }, "Failed to start Sathi API");
  process.exitCode = 1;
});

const shutdown = (signal: string, activeServer: Server) => {
  logger.info({ signal }, "Closing Sathi API");
  activeServer.close((error) => {
    if (error) {
      logger.error({ err: error }, "Failed to close Sathi API cleanly");
      process.exitCode = 1;
    }

    void prisma.$disconnect().catch((disconnectError: unknown) => {
      logger.error(
        { err: disconnectError },
        "Failed to disconnect Prisma cleanly",
      );
      process.exitCode = 1;
    });
  });
};

process.once("SIGINT", () => shutdown("SIGINT", server));
process.once("SIGTERM", () => shutdown("SIGTERM", server));
