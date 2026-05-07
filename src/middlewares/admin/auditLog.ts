import { Request, Response, NextFunction } from "express";
import { logger } from "@/logger";

export const auditLog = (action: string) => (req: Request, _res: Response, next: NextFunction) => {
  logger.info("ADMIN_AUDIT", {
    action,
    admin: req.admin?.email,
    role: req.admin?.role,
    method: req.method,
    path: req.originalUrl,
    ip: req.ip,
  });
  next();
};
