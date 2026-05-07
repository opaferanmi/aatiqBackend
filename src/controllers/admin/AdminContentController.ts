import { Request, Response, NextFunction } from "express";
import { AdminContentService } from "@/services/admin/AdminContentService";
import { sendSuccessResponse } from "@/utils/helpers";

export class AdminContentController {
  constructor(
    private service: AdminContentService = new AdminContentService(),
  ) {}

  getHomepage = async (_req: Request, res: Response, next: NextFunction) => {
    try {
      return sendSuccessResponse(res, {
        homepage: await this.service.getHomepage(),
      });
    } catch (err) {
      next(err);
    }
  };
  upsertHomepage = async (req: Request, res: Response, next: NextFunction) => {
    try {
      return sendSuccessResponse(
        res,
        { homepage: await this.service.upsertHomepage(req.body) },
        "Updated",
      );
    } catch (err) {
      next(err);
    }
  };
  getPage = async (req: Request, res: Response, next: NextFunction) => {
    try {
      return sendSuccessResponse(res, {
        page: await this.service.getPage(req.params.slug as string),
      });
    } catch (err) {
      next(err);
    }
  };
  upsertPage = async (req: Request, res: Response, next: NextFunction) => {
    try {
      return sendSuccessResponse(res, {
        page: await this.service.upsertPage(
          req.params.slug as string,
          req.body,
        ),
      });
    } catch (err) {
      next(err);
    }
  };
  createPage = async (req: Request, res: Response, next: NextFunction) => {
    try {
      return sendSuccessResponse(
        res,
        { page: await this.service.createPage(req.body) },
        "Created",
        201,
      );
    } catch (err) {
      next(err);
    }
  };
}
