import { Request, Response, NextFunction } from "express";
import { FilterService } from "@/services/client/FilterService";
import { sendSuccessResponse } from "@/utils/helpers";

export class FilterController {
  constructor(private service: FilterService = new FilterService()) {}

  getAgeRanges = async (_req: Request, res: Response, next: NextFunction) => {
    try {
      const ageRanges = await this.service.getAgeRanges();
      return sendSuccessResponse(res, { ageRanges });
    } catch (err) {
      next(err);
    }
  };

  getByCategory = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await this.service.getFiltersByCategory(
        req.params.categoryId as string,
      );
      return sendSuccessResponse(res, data);
    } catch (err) {
      next(err);
    }
  };
}
