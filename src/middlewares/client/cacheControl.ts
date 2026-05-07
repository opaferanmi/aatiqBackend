import { Request, Response, NextFunction } from "express";

export const cacheControl =
  (seconds: number) => (_req: Request, res: Response, next: NextFunction) => {
    res.setHeader("Cache-Control", `public, max-age=${seconds}`);
    next();
  };
