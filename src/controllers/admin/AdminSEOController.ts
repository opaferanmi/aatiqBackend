import { Request, Response, NextFunction } from "express";
import { AdminSEOService } from "@/services/admin/AdminSEOService";
import { sendSuccessResponse } from "@/utils/helpers";

export class AdminSEOController {
  constructor(private service: AdminSEOService = new AdminSEOService()) {}

  getGlobal = async (_req: Request, res: Response, next: NextFunction) => {
    try {
      return sendSuccessResponse(res, { seo: await this.service.getGlobal() });
    } catch (err) {
      next(err);
    }
  };
  upsertGlobal = async (req: Request, res: Response, next: NextFunction) => {
    try {
      return sendSuccessResponse(
        res,
        { seo: await this.service.upsertGlobal(req.body) },
        "Saved",
      );
    } catch (err) {
      next(err);
    }
  };
  listPages = async (_req: Request, res: Response, next: NextFunction) => {
    try {
      return sendSuccessResponse(res, {
        pages: await this.service.listPages(),
      });
    } catch (err) {
      next(err);
    }
  };
  createPageSEO = async (req: Request, res: Response, next: NextFunction) => {
    try {
      return sendSuccessResponse(
        res,
        { seo: await this.service.createPageSEO(req.body) },
        "Created",
        201,
      );
    } catch (err) {
      next(err);
    }
  };
  updatePageSEO = async (req: Request, res: Response, next: NextFunction) => {
    try {
      return sendSuccessResponse(res, {
        seo: await this.service.updatePageSEO(
          req.params.id as string,
          req.body,
        ),
      });
    } catch (err) {
      next(err);
    }
  };
  getProductSEO = async (req: Request, res: Response, next: NextFunction) => {
    try {
      return sendSuccessResponse(res, {
        seo: await this.service.getEntitySEO(
          "product",
          req.params.productId as string,
        ),
      });
    } catch (err) {
      next(err);
    }
  };
  upsertProductSEO = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ) => {
    try {
      return sendSuccessResponse(res, {
        seo: await this.service.upsertEntitySEO(
          "product",
          req.params.productId as string,
          {
            ...req.body,
            pageSlug:
              req.body.pageSlug || `product-${req.params.productId as string}`,
          },
        ),
      });
    } catch (err) {
      next(err);
    }
  };
  getCategorySEO = async (req: Request, res: Response, next: NextFunction) => {
    try {
      return sendSuccessResponse(res, {
        seo: await this.service.getEntitySEO(
          "category",
          req.params.categoryId as string,
        ),
      });
    } catch (err) {
      next(err);
    }
  };
  upsertCategorySEO = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ) => {
    try {
      return sendSuccessResponse(res, {
        seo: await this.service.upsertEntitySEO(
          "category",
          req.params.categoryId as string,
          {
            ...req.body,
            pageSlug:
              req.body.pageSlug ||
              `category-${req.params.categoryId as string}`,
          },
        ),
      });
    } catch (err) {
      next(err);
    }
  };
  generateSitemap = async (
    _req: Request,
    res: Response,
    next: NextFunction,
  ) => {
    try {
      const xml = await this.service.generateSitemap();
      return sendSuccessResponse(
        res,
        { xmlLength: xml.length },
        "Sitemap generated",
      );
    } catch (err) {
      next(err);
    }
  };
  listRedirects = async (_req: Request, res: Response, next: NextFunction) => {
    try {
      return sendSuccessResponse(res, {
        redirects: await this.service.listRedirects(),
      });
    } catch (err) {
      next(err);
    }
  };
  createRedirect = async (req: Request, res: Response, next: NextFunction) => {
    try {
      return sendSuccessResponse(
        res,
        { redirect: await this.service.createRedirect(req.body) },
        "Created",
        201,
      );
    } catch (err) {
      next(err);
    }
  };
  deleteRedirect = async (req: Request, res: Response, next: NextFunction) => {
    try {
      await this.service.deleteRedirect(req.params.id as string);
      return sendSuccessResponse(res, null, "Deleted");
    } catch (err) {
      next(err);
    }
  };
}
