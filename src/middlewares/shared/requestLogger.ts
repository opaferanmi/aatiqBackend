import morgan from "morgan";
import { logger } from "@/logger";

export const requestLogger = morgan("combined", {
  stream: { write: (msg) => logger.info(msg.trim()) },
});
