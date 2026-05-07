import { Request, Response, NextFunction } from "express";
import { AdminCategoryService } from "@/services/admin/AdminCategoryService";
import { sendSuccessResponse } from "@/utils/helpers";
import { HTTP_STATUS } from "@/utils/constants";

export class AdminCategoryController {
  constructor(
    private service: AdminCategoryService = new AdminCategoryService(),
  ) {}

  list = async (_req: Request, res: Response, next: NextFunction) => {
    try {
      return sendSuccessResponse(res, {
        categories: await this.service.list(),
      });
    } catch (err) {
      next(err);
    }
  };

  create = async (req: Request, res: Response, next: NextFunction) => {
    try {
      return sendSuccessResponse(
        res,
        { category: await this.service.create(req.body) },
        "Category created",
        HTTP_STATUS.CREATED,
      );
    } catch (err) {
      next(err);
    }
  };

  getCategory = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const category = await this.service.getCategory(req.params.id as string);
      if (!category) {
        return sendSuccessResponse(
          res,
          null,
          "Category not found",
          HTTP_STATUS.NOT_FOUND,
        );
      }
      return sendSuccessResponse(res, { category }, "Category retrieved");
    } catch (err) {
      next(err);
    }
  };

  update = async (req: Request, res: Response, next: NextFunction) => {
    try {
      return sendSuccessResponse(
        res,
        {
          category: await this.service.update(
            req.params.id as string,
            req.body,
          ),
        },
        "Category updated",
      );
    } catch (err) {
      next(err);
    }
  };

  delete = async (req: Request, res: Response, next: NextFunction) => {
    try {
      await this.service.delete(req.params.id as string);
      return sendSuccessResponse(res, null, "Category deleted");
    } catch (err) {
      next(err);
    }
  };

  createSub = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const sub = await this.service.createSubcategory(
        req.params.categoryId as string,
        req.body,
      );
      return sendSuccessResponse(
        res,
        { subcategory: sub },
        "Subcategory created",
        HTTP_STATUS.CREATED,
      );
    } catch (err) {
      next(err);
    }
  };

  updateSub = async (req: Request, res: Response, next: NextFunction) => {
    try {
      return sendSuccessResponse(res, {
        subcategory: await this.service.updateSubcategory(
          req.params.subId as string,
          req.body,
        ),
      });
    } catch (err) {
      next(err);
    }
  };

  deleteSub = async (req: Request, res: Response, next: NextFunction) => {
    try {
      await this.service.deleteSubcategory(req.params.subId as string);
      return sendSuccessResponse(res, null, "Subcategory deleted");
    } catch (err) {
      next(err);
    }
  };

  listAgeRanges = async (_req: Request, res: Response, next: NextFunction) => {
    try {
      return sendSuccessResponse(res, {
        ageRanges: await this.service.listAgeRanges(),
      });
    } catch (err) {
      next(err);
    }
  };

  createAgeRange = async (req: Request, res: Response, next: NextFunction) => {
    try {
      return sendSuccessResponse(
        res,
        { ageRange: await this.service.createAgeRange(req.body) },
        "Created",
        HTTP_STATUS.CREATED,
      );
    } catch (err) {
      next(err);
    }
  };

  updateAgeRange = async (req: Request, res: Response, next: NextFunction) => {
    try {
      return sendSuccessResponse(res, {
        ageRange: await this.service.updateAgeRange(
          req.params.id as string,
          req.body,
        ),
      });
    } catch (err) {
      next(err);
    }
  };

  deleteAgeRange = async (req: Request, res: Response, next: NextFunction) => {
    try {
      await this.service.deleteAgeRange(req.params.id as string);
      return sendSuccessResponse(res, null, "Deleted");
    } catch (err) {
      next(err);
    }
  };
}
