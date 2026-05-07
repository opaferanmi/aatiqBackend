import { Request, Response, NextFunction } from "express";
import { PageService } from "@/services/client/PageService";
import { sendSuccessResponse } from "@/utils/helpers";
import { AppError } from "@/middlewares/shared/errorHandler";
import { HTTP_STATUS, ERROR_CODES } from "@/utils/constants";

export class PageController {
  constructor(private service: PageService = new PageService()) {}

  getHome = async (_req: Request, res: Response, next: NextFunction) => {
    try {
      return sendSuccessResponse(res, await this.service.getHomepage());
    } catch (err) {
      next(err);
    }
  };

  getPage = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const page = await this.service.getPage(req.params.slug as string);
      if (!page)
        throw new AppError(
          "Page not found",
          HTTP_STATUS.NOT_FOUND,
          ERROR_CODES.NOT_FOUND,
        );
      return sendSuccessResponse(res, { page });
    } catch (err) {
      next(err);
    }
  };
}
