import { AdminHomepageRepository, AdminPageContentRepository } from "@/repositories/admin/AdminContentRepository";
import { CacheService } from "@/services/shared/CacheService";
import { CACHE_KEYS } from "@/utils/constants";
import { AppError } from "@/middlewares/shared/errorHandler";
import { HTTP_STATUS, ERROR_CODES } from "@/utils/constants";

export class AdminContentService {
  constructor(
    private homeRepo: AdminHomepageRepository = new AdminHomepageRepository(),
    private pageRepo: AdminPageContentRepository = new AdminPageContentRepository(),
    private cache: CacheService = new CacheService()
  ) {}

  async getHomepage() { return this.homeRepo.getOne(); }

  async upsertHomepage(data: any) {
    const existing = await this.homeRepo.getOne();
    let res;
    if (existing) res = await this.homeRepo.update(String(existing._id), data);
    else res = await this.homeRepo.create(data);
    await this.cache.delete(CACHE_KEYS.HOMEPAGE_CONTENT);
    return res;
  }

  async getPage(slug: string) {
    const p = await this.pageRepo.findBySlug(slug);
    if (!p) throw new AppError("Page not found", HTTP_STATUS.NOT_FOUND, ERROR_CODES.NOT_FOUND);
    return p;
  }

  async upsertPage(slug: string, data: any) {
    const existing = await this.pageRepo.findBySlug(slug);
    let res;
    if (existing) res = await this.pageRepo.update(String(existing._id), data);
    else res = await this.pageRepo.create({ ...data, pageSlug: slug });
    await this.cache.delete(CACHE_KEYS.PAGE_CONTENT(slug));
    return res;
  }

  async createPage(data: any) {
    const p = await this.pageRepo.create(data);
    await this.cache.delete(CACHE_KEYS.PAGE_CONTENT(p.pageSlug));
    return p;
  }
}
