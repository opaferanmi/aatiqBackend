import { createClient, RedisClientType } from "redis";
import { env } from "./env";
import { logger } from "@/logger";

let redisClient: RedisClientType;

export async function connectRedis(): Promise<RedisClientType> {
  redisClient = createClient({ url: env.REDIS_URL });

  redisClient.on("error", (err) => {
    logger.error("Redis Client Error:", err);
  });

  redisClient.on("connect", () => {
    logger.info("Redis connected successfully");
  });

  await redisClient.connect();
  return redisClient;
}

export function getRedisClient(): RedisClientType {
  if (!redisClient) {
    throw new Error("Redis client not initialized. Call connectRedis() first.");
  }
  return redisClient;
}

export { redisClient as redis };