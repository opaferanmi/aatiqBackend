import { Request, Response, NextFunction } from "express";
import { HTTP_STATUS, ERROR_CODES } from "@/utils/constants";
import { logger } from "@/logger";

export class AppError extends Error {
  constructor(
    public message: string,
    public statusCode: number = HTTP_STATUS.INTERNAL_SERVER_ERROR,
    public errorCode: string = ERROR_CODES.INTERNAL_ERROR,
    public details?: any
  ) {
    super(message);
    this.name = "AppError";
    Error.captureStackTrace(this, this.constructor);
  }
}

export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _next: NextFunction
): void => {
  logger.error(err.message, { stack: err.stack, path: req.originalUrl });

  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      success: false,
      message: err.message,
      error: err.errorCode,
      details: err.details || null,
      timestamp: new Date().toISOString(),
      path: req.originalUrl,
    });
    return;
  }

  if ((err as any).code === 11000) {
    res.status(HTTP_STATUS.CONFLICT).json({
      success: false,
      message: "Duplicate entry",
      error: ERROR_CODES.DUPLICATE_ENTRY,
      details: (err as any).keyValue || null,
      timestamp: new Date().toISOString(),
      path: req.originalUrl,
    });
    return;
  }

  if (err.name === "ValidationError") {
    res.status(HTTP_STATUS.UNPROCESSABLE_ENTITY).json({
      success: false,
      message: err.message,
      error: ERROR_CODES.VALIDATION_ERROR,
      details: null,
      timestamp: new Date().toISOString(),
      path: req.originalUrl,
    });
    return;
  }

  res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
    success: false,
    message: "Internal server error",
    error: ERROR_CODES.INTERNAL_ERROR,
    details: null,
    timestamp: new Date().toISOString(),
    path: req.originalUrl,
  });
};
