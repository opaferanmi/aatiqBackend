import { Request, Response, NextFunction } from "express";
import { AppError } from "../shared/errorHandler";
import { HTTP_STATUS, ERROR_CODES, ROLE_PERMISSIONS } from "@/utils/constants";

export const requirePermission =
  (...required: string[]) =>
  (req: Request, _res: Response, next: NextFunction) => {
    const admin = req.admin;
    if (!admin) {
      return next(new AppError("Unauthorized", HTTP_STATUS.UNAUTHORIZED, ERROR_CODES.UNAUTHORIZED));
    }
    const rolePerms = ROLE_PERMISSIONS[admin.role] || [];
    const allPerms = new Set([...rolePerms, ...(admin.permissions || [])]);
    const ok = required.every((p) => allPerms.has(p));
    if (!ok) {
      return next(
        new AppError("Insufficient permissions", HTTP_STATUS.FORBIDDEN, ERROR_CODES.AUTHORIZATION_ERROR)
      );
    }
    next();
  };

export const requireRole =
  (...roles: string[]) =>
  (req: Request, _res: Response, next: NextFunction) => {
    const admin = req.admin;
    if (!admin || !roles.includes(admin.role)) {
      return next(
        new AppError("Forbidden", HTTP_STATUS.FORBIDDEN, ERROR_CODES.AUTHORIZATION_ERROR)
      );
    }
    next();
  };
