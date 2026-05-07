import rateLimit from "express-rate-limit";
import { HTTP_STATUS, ERROR_CODES } from "@/utils/constants";

export const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 200,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many requests",
    error: ERROR_CODES.RATE_LIMIT_EXCEEDED,
  },
});

export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: {
    success: false,
    message: "Too many auth attempts",
    error: ERROR_CODES.RATE_LIMIT_EXCEEDED,
  },
});

export const enquiryLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 5,
  message: {
    success: false,
    message: "Too many enquiries",
    error: ERROR_CODES.RATE_LIMIT_EXCEEDED,
  },
});
export { HTTP_STATUS };
