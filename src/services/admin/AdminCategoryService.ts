import {
  AdminCategoryRepository,
  AdminSubcategoryRepository,
  AdminAgeRangeRepository,
} from "@/repositories/admin/AdminCategoryRepository";
import { Category, ICategory } from "@/models/Category";
import { CacheService } from "@/services/shared/CacheService";
import { generateSlug } from "@/utils/slugGenerator";
import { AppError } from "@/middlewares/shared/errorHandler";
import { HTTP_STATUS, ERROR_CODES, CACHE_KEYS } from "@/utils/constants";

export class AdminCategoryService {
  constructor(
    private repo: AdminCategoryRepository = new AdminCategoryRepository(),
    private subRepo: AdminSubcategoryRepository = new AdminSubcategoryRepository(),
    private ageRepo: AdminAgeRangeRepository = new AdminAgeRangeRepository(),
    private cache: CacheService = new CacheService(),
  ) {}

  async list() {
    return this.repo.find(
      { deletedAt: null },
      undefined,
      undefined,
      undefined,
      { displayOrder: 1 },
    );
  }

  async getCategory(id: string) {
    let data = await this.repo.findById(id);
    if (!data || data.deletedAt)
      throw new AppError(
        "Category not found",
        HTTP_STATUS.NOT_FOUND,
        ERROR_CODES.CATEGORY_NOT_FOUND,
      );

    const subcategories = await this.subRepo.find(
      { categoryId: id, deletedAt: null },
      undefined,
      undefined,
      undefined,
      { displayOrder: 1 },
    );
    const category = { ...data.toObject(), subcategories };
    return category;
  }

  async create(data: any) {
    if (!data.slug) data.slug = generateSlug(data.name);
    const c = await this.repo.create(data);
    await this.cache.delete(CACHE_KEYS.ALL_CATEGORIES);
    return c;
  }

  async update(id: string, data: any) {
    const c = await this.repo.update(id, data);
    if (!c)
      throw new AppError(
        "Category not found",
        HTTP_STATUS.NOT_FOUND,
        ERROR_CODES.CATEGORY_NOT_FOUND,
      );
    await this.cache.delete(CACHE_KEYS.ALL_CATEGORIES);
    await this.cache.delete(CACHE_KEYS.CATEGORY_WITH_SUBS(id));
    return c;
  }

  async delete(id: string) {
    const c = await this.repo.softDelete(id);
    if (!c)
      throw new AppError(
        "Category not found",
        HTTP_STATUS.NOT_FOUND,
        ERROR_CODES.CATEGORY_NOT_FOUND,
      );
    await this.cache.delete(CACHE_KEYS.ALL_CATEGORIES);
    return c;
  }

  async createSubcategory(categoryId: string, data: any) {
    const cat = await Category.findById(categoryId).exec();
    if (!cat)
      throw new AppError(
        "Category not found",
        HTTP_STATUS.NOT_FOUND,
        ERROR_CODES.CATEGORY_NOT_FOUND,
      );
    if (!data.slug) data.slug = generateSlug(data.name);
    return this.subRepo.create({ ...data, categoryId, categoryName: cat.name });
  }

  async updateSubcategory(subId: string, data: any) {
    const s = await this.subRepo.update(subId, data);
    if (!s)
      throw new AppError(
        "Subcategory not found",
        HTTP_STATUS.NOT_FOUND,
        ERROR_CODES.SUBCATEGORY_NOT_FOUND,
      );
    return s;
  }

  async deleteSubcategory(subId: string) {
    const s = await this.subRepo.softDelete(subId);
    if (!s)
      throw new AppError(
        "Subcategory not found",
        HTTP_STATUS.NOT_FOUND,
        ERROR_CODES.SUBCATEGORY_NOT_FOUND,
      );
    return s;
  }

  async listAgeRanges() {
    return this.ageRepo.find({}, undefined, undefined, undefined, {
      displayOrder: 1,
    });
  }

  async createAgeRange(data: any) {
    if (!data.slug) data.slug = generateSlug(data.label);
    return this.ageRepo.create(data);
  }

  async updateAgeRange(id: string, data: any) {
    const a = await this.ageRepo.update(id, data);
    if (!a)
      throw new AppError(
        "AgeRange not found",
        HTTP_STATUS.NOT_FOUND,
        ERROR_CODES.AGE_RANGE_NOT_FOUND,
      );
    return a;
  }

  async deleteAgeRange(id: string) {
    const a = await this.ageRepo.delete(id);
    if (!a)
      throw new AppError(
        "AgeRange not found",
        HTTP_STATUS.NOT_FOUND,
        ERROR_CODES.AGE_RANGE_NOT_FOUND,
      );
    return a;
  }
}
