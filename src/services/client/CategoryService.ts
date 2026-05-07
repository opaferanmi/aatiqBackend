import { CategoryRepository } from "@/repositories/client/CategoryRepository";
import { SubcategoryRepository } from "@/repositories/client/SubcategoryRepository";
import { CacheService } from "@/services/shared/CacheService";
import { CACHE_KEYS } from "@/utils/constants";
import { env } from "@/config/env";

export class CategoryService {
  constructor(
    private repo: CategoryRepository = new CategoryRepository(),
    private subRepo: SubcategoryRepository = new SubcategoryRepository(),
    private cache: CacheService = new CacheService()
  ) {}

  async getAll() {
    const cached = await this.cache.getJSON<any>(CACHE_KEYS.ALL_CATEGORIES);
    if (cached) return cached;
    const cats = await this.repo.findActive();
    await this.cache.setJSON(CACHE_KEYS.ALL_CATEGORIES, cats, env.CACHE_TTL_CATEGORY);
    return cats;
  }

  async getById(id: string) {
    const cached = await this.cache.getJSON<any>(CACHE_KEYS.CATEGORY_WITH_SUBS(id));
    if (cached) return cached;
    const category = await this.repo.findById(id);
    if (!category) return null;
    const subcategories = await this.subRepo.findByCategory(id);
    const result = { category, subcategories };
    await this.cache.setJSON(CACHE_KEYS.CATEGORY_WITH_SUBS(id), result, env.CACHE_TTL_CATEGORY);
    return result;
  }

  async getBySlug(slug: string) {
    const category = await this.repo.findBySlug(slug);
    if (!category) return null;
    const subcategories = await this.subRepo.findByCategory(String(category._id));
    return { category, subcategories };
  }
}

export class SubcategoryService {
  constructor(
    private repo: SubcategoryRepository = new SubcategoryRepository()
  ) {}

  async getByCategory(categoryId: string) { return this.repo.findByCategory(categoryId); }
  async getById(id: string) { return this.repo.findById(id); }
  async getBySlug(slug: string) { return this.repo.findBySlug(slug); }
}
