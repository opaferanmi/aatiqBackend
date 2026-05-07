import winston from "winston";
import { env } from "@/config/env";

// Only use File transport in development, Console only in production (Vercel)
const transports: winston.transport[] = [
  new winston.transports.Console({
    format: winston.format.combine(
      winston.format.colorize(),
      winston.format.simple()
    ),
  }),
];

// Only write to files in development
if (process.env.NODE_ENV === "development" || process.env.NODE_ENV === "dev") {
  transports.push(
    new winston.transports.File({ filename: env.LOG_FILE })
  );
}

export const logger = winston.createLogger({
  level: env.LOG_LEVEL,
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.errors({ stack: true }),
    winston.format.json()
  ),
  transports,
});