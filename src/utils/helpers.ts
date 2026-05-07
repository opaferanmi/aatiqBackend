import { Response } from "express";

export const sendSuccessResponse = (
  res: Response,
  data: any,
  message: string = "Success",
  statusCode: number = 200
) => {
  return res.status(statusCode).json({
    success: true,
    message,
    data,
    timestamp: new Date().toISOString(),
    path: res.req?.originalUrl,
  });
};

export const sendErrorResponse = (
  res: Response,
  message: string,
  statusCode: number = 500,
  errorCode: string = "INTERNAL_ERROR",
  details: any = null
) => {
  return res.status(statusCode).json({
    success: false,
    message,
    error: errorCode,
    details,
    timestamp: new Date().toISOString(),
    path: res.req?.originalUrl,
  });
};

export const sendPaginatedResponse = (
  res: Response,
  data: any[],
  meta: { total: number; page: number; limit: number; filters?: any }
) => {
  const totalPages = Math.ceil(meta.total / meta.limit);
  return res.status(200).json({
    success: true,
    message: "Data retrieved",
    data,
    pagination: {
      total: meta.total,
      page: meta.page,
      limit: meta.limit,
      totalPages,
      hasNext: meta.page < totalPages,
      hasPrev: meta.page > 1,
    },
    filters: meta.filters || undefined,
    timestamp: new Date().toISOString(),
    path: res.req?.originalUrl,
  });
};
