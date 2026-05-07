import { Request, Response } from "express";
import { HTTP_STATUS, ERROR_CODES } from "@/utils/constants";

export const notFound = (req: Request, res: Response) => {
  res.status(HTTP_STATUS.NOT_FOUND).json({
    success: false,
    message: `Route not found: ${req.originalUrl}`,
    error: ERROR_CODES.NOT_FOUND,
    details: null,
    timestamp: new Date().toISOString(),
    path: req.originalUrl,
  });
};
