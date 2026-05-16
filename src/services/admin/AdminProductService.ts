import { AdminProductRepository } from "@/repositories/admin/AdminProductRepository";
import { Category } from "@/models/Category";
import { Subcategory } from "@/models/Subcategory";
import { AgeRange } from "@/models/AgeRange";
import { CacheService } from "@/services/shared/CacheService";
import { generateSlug, uniqueSlug } from "@/utils/slugGenerator";
import { AppError } from "@/middlewares/shared/errorHandler";
import { HTTP_STATUS, ERROR_CODES, CACHE_KEYS } from "@/utils/constants";

export class AdminProductService {
  constructor(
    private repo: AdminProductRepository = new AdminProductRepository(),
    private cache: CacheService = new CacheService(),
  ) {}

  async list(query: any) {
    const { page = 1, limit = 20, search, type, categoryId } = query;
    const filter: any = { deletedAt: null };
    if (type) filter.productType = type;
    if (categoryId) filter.categoryId = categoryId;
    if (search)
      filter.$or = [
        { title: new RegExp(search, "i") },
        { itemNumber: new RegExp(search, "i") },
      ];
    return this.repo.findWithPagination(
      filter,
      parseInt(page),
      parseInt(limit),
    );
  }

  async getById(id: string) {
    const product = await this.repo.findById(id);
    if (!product)
      throw new AppError(
        "Product not found",
        HTTP_STATUS.NOT_FOUND,
        ERROR_CODES.PRODUCT_NOT_FOUND,
      );
    return product;
  }

  async create(data: any) {
    this.sanitizeObjectIdFields(data);
    const cat = await Category.findById(data.categoryId).exec();
    if (!cat)
      throw new AppError(
        "Category not found",
        HTTP_STATUS.BAD_REQUEST,
        ERROR_CODES.CATEGORY_NOT_FOUND,
      );
    data.categoryName = cat.name;

    if (data.subcategoryId) {
      const sub = await Subcategory.findById(data.subcategoryId).exec();
      if (sub) data.subcategoryName = sub.name;
    }
    if (data.ageRangeId) {
      const ar = await AgeRange.findById(data.ageRangeId).exec();
      if (ar) data.ageRangeLabel = ar.label;
    }
    if (!data.slug) data.slug = generateSlug(data.title);
    try {
      const product = await this.repo.create(data);
      await this.invalidateCache();
      return product;
    } catch (err: any) {
      if (err.code === 11000) {
        data.slug = uniqueSlug(data.title);
        const product = await this.repo.create(data);
        await this.invalidateCache();
        return product;
      }
      throw err;
    }
  }

  async update(id: string, data: any) {
    this.sanitizeObjectIdFields(data);
    const product = await this.repo.update(id, data);
    if (!product)
      throw new AppError(
        "Product not found",
        HTTP_STATUS.NOT_FOUND,
        ERROR_CODES.PRODUCT_NOT_FOUND,
      );
    await this.invalidateCache(id);
    return product;
  }

  async delete(id: string) {
    const product = await this.repo.softDelete(id);
    if (!product)
      throw new AppError(
        "Product not found",
        HTTP_STATUS.NOT_FOUND,
        ERROR_CODES.PRODUCT_NOT_FOUND,
      );
    await this.invalidateCache(id);
    return product;
  }

  private async invalidateCache(id?: string) {
    await this.cache.deletePattern("products:*");
    if (id) await this.cache.delete(CACHE_KEYS.PRODUCT(id));
  }
  private sanitizeObjectIdFields(data: any) {
    const objectIdFields = [
      "categoryId",
      "subcategoryId",
      "ageRangeId",
      "seoId",
    ];
    for (const field of objectIdFields) {
      if (data[field] === "" || data[field] === null) {
        data[field] = undefined;
      }
    }
    if (Array.isArray(data.relatedProductIds)) {
      data.relatedProductIds = data.relatedProductIds.filter(
        (id: string) => id && id.trim() !== "",
      );
    }
    return data;
  }
}
