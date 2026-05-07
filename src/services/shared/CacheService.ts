import { getRedisClient } from "@/config/redis";
import { logger } from "@/logger";

export class CacheService {
  private get client() {
    return getRedisClient();
  }

  async get(key: string): Promise<string | null> {
    try {
      return await this.client.get(key);
    } catch {
      return null;
    }
  }

  async set(key: string, value: string, ttl?: number): Promise<void> {
    try {
      if (ttl) await this.client.setEx(key, ttl, value);
      else await this.client.set(key, value);
    } catch (err) {
      logger.error("Cache set error", err);
    }
  }

  async delete(key: string): Promise<void> {
    try {
      await this.client.del(key);
    } catch (err) {
      logger.error("Cache delete error", err);
    }
  }

  async deletePattern(pattern: string): Promise<void> {
    try {
      const keys = await this.client.keys(pattern);
      if (keys.length > 0) await this.client.del(keys);
    } catch (err) {
      logger.error("Cache deletePattern error", err);
    }
  }

  async getJSON<T>(key: string): Promise<T | null> {
    const v = await this.get(key);
    if (!v) return null;
    try {
      return JSON.parse(v) as T;
    } catch {
      return null;
    }
  }

  async setJSON(key: string, value: any, ttl?: number): Promise<void> {
    await this.set(key, JSON.stringify(value), ttl);
  }

  async flushAll(): Promise<void> {
    try {
      await this.client.flushDb();
    } catch (err) {
      logger.error("Cache flushAll error", err);
    }
  }
}

export const cacheService = new CacheService();
export const flushAllCache = async (): Promise<void> => {
  await cacheService.flushAll();
};
