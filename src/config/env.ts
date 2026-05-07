import dotenv from "dotenv";
dotenv.config();

const required = ["JWT_SECRET", "JWT_REFRESH_SECRET", "MONGODB_URI"];
for (const k of required) {
  if (!process.env[k]) {
    // eslint-disable-next-line no-console
    console.warn(`[env] Missing required env: ${k}`);
  }
}

export const env = {
  NODE_ENV: process.env.NODE_ENV || "development",
  PORT: parseInt(process.env.PORT || "5000", 10),
  JWT_SECRET: process.env.JWT_SECRET || "dev_jwt_secret",
  JWT_REFRESH_SECRET: process.env.JWT_REFRESH_SECRET || "dev_refresh_secret",
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || "1d",
  JWT_REFRESH_EXPIRES_IN: process.env.JWT_REFRESH_EXPIRES_IN || "7d",
  MONGODB_URI: process.env.MONGODB_URI || "mongodb://localhost:27017/antiques_db",
  REDIS_URL: process.env.REDIS_URL || "redis://localhost:6379",
  EMAIL_TRANSPORT: process.env.EMAIL_TRANSPORT || "gmail",
  EMAIL_FROM: process.env.EMAIL_FROM || "noreply@example.com",
  EMAIL_FROM_NAME: process.env.EMAIL_FROM_NAME || "Luxury Antiques",
  EMAIL_USER: process.env.EMAIL_USER || "",
  EMAIL_PASSWORD: process.env.EMAIL_PASSWORD || "",
  ADMIN_ENQUIRY_EMAIL: process.env.ADMIN_ENQUIRY_EMAIL || "admin@example.com",
  CLOUDINARY_CLOUD_NAME: process.env.CLOUDINARY_CLOUD_NAME || "",
  CLOUDINARY_API_KEY: process.env.CLOUDINARY_API_KEY || "",
  CLOUDINARY_API_SECRET: process.env.CLOUDINARY_API_SECRET || "",
  BASE_URL: process.env.BASE_URL || "http://localhost:5000",
  SITEMAP_ENABLED: process.env.SITEMAP_ENABLED !== "false",
  ROBOTS_TXT_ENABLED: process.env.ROBOTS_TXT_ENABLED !== "false",
  LOG_LEVEL: process.env.LOG_LEVEL || "info",
  LOG_FILE: process.env.LOG_FILE || "logs/app.log",
  CORS_ORIGIN: (process.env.CORS_ORIGIN || "*").split(",").map((s) => s.trim()),
  CACHE_TTL_HOMEPAGE: parseInt(process.env.CACHE_TTL_HOMEPAGE || "86400", 10),
  CACHE_TTL_PRODUCT: parseInt(process.env.CACHE_TTL_PRODUCT || "3600", 10),
  CACHE_TTL_CATEGORY: parseInt(process.env.CACHE_TTL_CATEGORY || "86400", 10),
};
