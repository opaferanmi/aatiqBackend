import { Request, Response, NextFunction } from "express";
import { AdminEnquiryService } from "@/services/admin/AdminEnquiryService";
import { sendSuccessResponse, sendPaginatedResponse } from "@/utils/helpers";
import { AdminEnquiryRepository } from "@/repositories/admin/AdminEnquiryRepository";

export class AdminEnquiryController {
  constructor(
    private service: AdminEnquiryService = new AdminEnquiryService(),
    private repo: AdminEnquiryRepository = new AdminEnquiryRepository(),
  ) {}

  stats = async (_req: Request, res: Response, next: NextFunction) => {
    try {
      return sendSuccessResponse(res, await this.repo.statusCounts());
    } catch (err) {
      next(err);
    }
  };

  list = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { data, total } = await this.service.list(req.query);
      const page = parseInt((req.query.page as string) || "1");
      const limit = parseInt((req.query.limit as string) || "20");
      return sendPaginatedResponse(res, data, { total, page, limit });
    } catch (err) {
      next(err);
    }
  };
  getById = async (req: Request, res: Response, next: NextFunction) => {
    try {
      return sendSuccessResponse(res, {
        enquiry: await this.service.getById(req.params.id as string),
      });
    } catch (err) {
      next(err);
    }
  };
  updateStatus = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const e = await this.service.updateStatus(
        req.params.id as string,
        req.body.status,
        req.body.adminNotes,
        req.admin?.userId,
      );
      return sendSuccessResponse(res, { enquiry: e }, "Status updated");
    } catch (err) {
      next(err);
    }
  };
  delete = async (req: Request, res: Response, next: NextFunction) => {
    try {
      await this.service.delete(req.params.id as string);
      return sendSuccessResponse(res, null, "Deleted");
    } catch (err) {
      next(err);
    }
  };
  exportCSV = async (_req: Request, res: Response, next: NextFunction) => {
    try {
      const csv = await this.service.exportCSV();
      res.setHeader("Content-Type", "text/csv");
      res.setHeader(
        "Content-Disposition",
        "attachment; filename=enquiries.csv",
      );
      return res.send(csv);
    } catch (err) {
      next(err);
    }
  };
}
