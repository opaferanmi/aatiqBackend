import app from "./app";
import { env } from "@/config/env";
import { connectDatabase } from "@/config/database";
import { connectRedis } from "@/config/redis";
import { logger } from "@/logger";
import { configureCloudinary } from "./config/cloudinary";
import { cacheService } from "./services/shared/CacheService";

export const startServer = async () => {
  configureCloudinary();
  await connectDatabase();
  await connectRedis();
  // await cacheService.flushAll();
  app.listen(env.PORT, () => {
    logger.info(`Server running on port ${env.PORT} (${env.NODE_ENV})`);
  });
};