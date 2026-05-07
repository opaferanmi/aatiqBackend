import { Request, Response, NextFunction } from "express";
import { AdminProductService } from "@/services/admin/AdminProductService";
import { sendSuccessResponse, sendPaginatedResponse } from "@/utils/helpers";
import { HTTP_STATUS } from "@/utils/constants";

export class AdminProductController {
  constructor(private service: AdminProductService = new AdminProductService()) {}

  list = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { data, total } = await this.service.list(req.query);
      const page = parseInt((req.query.page as string) || "1");
      const limit = parseInt((req.query.limit as string) || "20");
      return sendPaginatedResponse(res, data, { total, page, limit });
    } catch (err) { next(err); }
  };

  getById = async (req: Request, res: Response, next: NextFunction) => {
    try { return sendSuccessResponse(res, { product: await this.service.getById(req.params.id as string) }); }
    catch (err) { next(err); }
  };

  create = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const product = await this.service.create(req.body);
      return sendSuccessResponse(res, { product }, "Product created", HTTP_STATUS.CREATED);
    } catch (err) { next(err); }
  };

  update = async (req: Request, res: Response, next: NextFunction) => {
    try { return sendSuccessResponse(res, { product: await this.service.update(req.params.id as string, req.body) }, "Product updated"); }
    catch (err) { next(err); }
  };

  delete = async (req: Request, res: Response, next: NextFunction) => {
    try { await this.service.delete(req.params.id as string); return sendSuccessResponse(res, null, "Product deleted"); }
    catch (err) { next(err); }
  };
}
