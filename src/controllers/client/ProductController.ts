import { Request, Response, NextFunction } from "express";
import { ProductService } from "@/services/client/ProductService";
import { sendSuccessResponse, sendPaginatedResponse } from "@/utils/helpers";
import { AppError } from "@/middlewares/shared/errorHandler";
import { HTTP_STATUS, ERROR_CODES } from "@/utils/constants";

export class ProductController {
  constructor(private service: ProductService = new ProductService()) {}

  getProducts = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const {
        type,
        categoryId,
        subcategoryId,
        ageRangeId,
        page = 1,
        limit = 12,
        sort,
      } = req.query as any;
      const { products, total, filters } = await this.service.getProducts({
        type,
        categoryId,
        subcategoryId,
        ageRangeId,
        page: parseInt(page),
        limit: parseInt(limit),
        sort,
      });
      return sendPaginatedResponse(res, products, {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        filters,
      });
    } catch (err) {
      next(err);
    }
  };

  getProductById = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const product = await this.service.getProductById(req.params.id as string);
      if (!product)
        throw new AppError(
          "Product not found",
          HTTP_STATUS.NOT_FOUND,
          ERROR_CODES.PRODUCT_NOT_FOUND,
        );
      return sendSuccessResponse(res, { product });
    } catch (err) {
      next(err);
    }
  };

  getProductBySlug = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ) => {
    try {
      const product = await this.service.getProductBySlug(req.params.slug as string);
      if (!product)
        throw new AppError(
          "Product not found",
          HTTP_STATUS.NOT_FOUND,
          ERROR_CODES.PRODUCT_NOT_FOUND,
        );
      return sendSuccessResponse(res, { product });
    } catch (err) {
      next(err);
    }
  };

  getFeatured = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const limit = parseInt((req.query.limit as string) || "6");
      const products = await this.service.getFeatured(limit);
      return sendSuccessResponse(res, { products });
    } catch (err) {
      next(err);
    }
  };

  getHighlights = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const limit = parseInt((req.query.limit as string) || "6");
      const products = await this.service.getHighlights(limit);
      return sendSuccessResponse(res, { products });
    } catch (err) {
      next(err);
    }
  };

  getRelated = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const limit = parseInt((req.query.limit as string) || "6");
      const products = await this.service.getRelated(req.params.id as string, limit);
      return sendSuccessResponse(res, { products });
    } catch (err) {
      next(err);
    }
  };
}
