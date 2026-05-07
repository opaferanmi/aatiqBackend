import { startServer } from "./server";
import { logger } from "@/logger";

startServer().catch((err) => {
  logger.error("Failed to start server", err);
  process.exit(1);
});

process.on("unhandledRejection", (reason) => logger.error("Unhandled rejection", reason));
process.on("uncaughtException", (err) => { logger.error("Uncaught exception", err); process.exit(1); });
