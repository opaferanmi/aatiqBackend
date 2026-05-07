import { Request, Response, NextFunction } from "express";
import {
  CategoryService,
  SubcategoryService,
} from "@/services/client/CategoryService";
import { sendSuccessResponse } from "@/utils/helpers";
import { AppError } from "@/middlewares/shared/errorHandler";
import { HTTP_STATUS, ERROR_CODES } from "@/utils/constants";

export class CategoryController {
  constructor(
    private service: CategoryService = new CategoryService(),
    private subService: SubcategoryService = new SubcategoryService(),
  ) {}

  getAll = async (_req: Request, res: Response, next: NextFunction) => {
    try {
      
      const categories = await this.service.getAll();
      return sendSuccessResponse(res, { categories });
    } catch (err) {
      next(err);
    }
  };

  getById = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await this.service.getById(req.params.id as string);
      if (!result)
        throw new AppError(
          "Category not found",
          HTTP_STATUS.NOT_FOUND,
          ERROR_CODES.CATEGORY_NOT_FOUND,
        );
      return sendSuccessResponse(res, result);
    } catch (err) {
      next(err);
    }
  };

  getBySlug = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await this.service.getBySlug(req.params.slug as string);
      if (!result)
        throw new AppError(
          "Category not found",
          HTTP_STATUS.NOT_FOUND,
          ERROR_CODES.CATEGORY_NOT_FOUND,
        );
      return sendSuccessResponse(res, result);
    } catch (err) {
      next(err);
    }
  };

  getSubcategoriesByCategory = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ) => {
    try {
      const subs = await this.subService.getByCategory(req.params.categoryId as string);
      return sendSuccessResponse(res, { subcategories: subs });
    } catch (err) {
      next(err);
    }
  };

  getSubcategoryById = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ) => {
    try {
      const sub = await this.subService.getById(req.params.id as string);
      if (!sub)
        throw new AppError(
          "Subcategory not found",
          HTTP_STATUS.NOT_FOUND,
          ERROR_CODES.SUBCATEGORY_NOT_FOUND,
        );
      return sendSuccessResponse(res, { subcategory: sub });
    } catch (err) {
      next(err);
    }
  };

  getSubcategoryBySlug = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ) => {
    try {
      const sub = await this.subService.getBySlug(req.params.slug as string);
      if (!sub)
        throw new AppError(
          "Subcategory not found",
          HTTP_STATUS.NOT_FOUND,
          ERROR_CODES.SUBCATEGORY_NOT_FOUND,
        );
      return sendSuccessResponse(res, { subcategory: sub });
    } catch (err) {
      next(err);
    }
  };
}
