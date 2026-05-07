import { Request, Response, NextFunction } from "express";
import { AdminSettingsService } from "@/services/admin/AdminSettingsService";
import { sendSuccessResponse } from "@/utils/helpers";

export class AdminSettingsController {
  constructor(
    private service: AdminSettingsService = new AdminSettingsService(),
  ) {}

  getSite = async (_req: Request, res: Response, next: NextFunction) => {
    try {
      return sendSuccessResponse(res, {
        settings: await this.service.getSiteSettings(),
      });
    } catch (err) {
      next(err);
    }
  };
  upsertSite = async (req: Request, res: Response, next: NextFunction) => {
    try {
      return sendSuccessResponse(
        res,
        { settings: await this.service.upsertSiteSettings(req.body) },
        "Updated",
      );
    } catch (err) {
      next(err);
    }
  };
  listAdminUsers = async (_req: Request, res: Response, next: NextFunction) => {
    try {
      return sendSuccessResponse(res, {
        users: await this.service.listAdminUsers(),
      });
    } catch (err) {
      next(err);
    }
  };
  createAdminUser = async (req: Request, res: Response, next: NextFunction) => {
    try {
      return sendSuccessResponse(
        res,
        { user: await this.service.createAdminUser(req.body) },
        "Created",
        201,
      );
    } catch (err) {
      next(err);
    }
  };
  updateAdminUser = async (req: Request, res: Response, next: NextFunction) => {
    try {
      return sendSuccessResponse(res, {
        user: await this.service.updateAdminUser(req.params.id as string, req.body),
      });
    } catch (err) {
      next(err);
    }
  };
  deleteAdminUser = async (req: Request, res: Response, next: NextFunction) => {
    try {
      await this.service.deleteAdminUser(req.params.id as string);
      return sendSuccessResponse(res, null, "Deleted");
    } catch (err) {
      next(err);
    }
  };
}
