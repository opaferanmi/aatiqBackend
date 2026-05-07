import { Request, Response, NextFunction } from "express";
import { AppError } from "../shared/errorHandler";
import { HTTP_STATUS, ERROR_CODES } from "@/utils/constants";
import { verifyAccessToken, JWTPayload } from "@/utils/jwt";

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Express {
    interface Request {
      admin?: JWTPayload;
    }
  }
}

export const adminAuth = (req: Request, _res: Response, next: NextFunction) => {
  try {
    const header = req.headers.authorization;
    if (!header || !header.startsWith("Bearer ")) {
      throw new AppError("Token required", HTTP_STATUS.UNAUTHORIZED, ERROR_CODES.TOKEN_REQUIRED);
    }
    const token = header.substring(7);
    const payload = verifyAccessToken(token);
    req.admin = payload;
    next();
  } catch (err: any) {
    if (err.name === "TokenExpiredError") {
      return next(new AppError("Token expired", HTTP_STATUS.UNAUTHORIZED, ERROR_CODES.TOKEN_EXPIRED));
    }
    if (err.name === "JsonWebTokenError") {
      return next(new AppError("Invalid token", HTTP_STATUS.UNAUTHORIZED, ERROR_CODES.INVALID_TOKEN));
    }
    next(err);
  }
};
