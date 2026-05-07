import { AdminPageSEORepository, AdminSEOSettingsRepository, AdminRedirectRepository } from "@/repositories/admin/AdminSEORepository";
import { CacheService } from "@/services/shared/CacheService";
import { CACHE_KEYS } from "@/utils/constants";
import { sitemapService } from "@/services/shared/SitemapService";
import { AppError } from "@/middlewares/shared/errorHandler";
import { HTTP_STATUS, ERROR_CODES } from "@/utils/constants";

export class AdminSEOService {
  constructor(
    private pageRepo: AdminPageSEORepository = new AdminPageSEORepository(),
    private globalRepo: AdminSEOSettingsRepository = new AdminSEOSettingsRepository(),
    private redirectRepo: AdminRedirectRepository = new AdminRedirectRepository(),
    private cache: CacheService = new CacheService()
  ) {}

  async getGlobal() { return this.globalRepo.getOne(); }

  async upsertGlobal(data: any) {
    const existing = await this.globalRepo.getOne();
    let saved;
    if (existing) saved = await this.globalRepo.update(String(existing._id), data);
    else saved = await this.globalRepo.create(data);
    await this.cache.delete(CACHE_KEYS.SEO_GLOBAL);
    return saved;
  }

  async listPages() { return this.pageRepo.find({ entityType: "page" }); }
  async createPageSEO(data: any) { return this.pageRepo.create(data); }
  async updatePageSEO(id: string, data: any) {
    const p = await this.pageRepo.update(id, data);
    if (!p) throw new AppError("SEO page not found", HTTP_STATUS.NOT_FOUND, ERROR_CODES.SEO_CONFIG_ERROR);
    await this.cache.delete(CACHE_KEYS.PAGE_SEO(p.pageSlug));
    return p;
  }

  async getEntitySEO(entityType: string, entityId: string) {
    return this.pageRepo.findByEntity(entityType, entityId);
  }
  async upsertEntitySEO(entityType: string, entityId: string, data: any) {
    const existing = await this.pageRepo.findByEntity(entityType, entityId);
    if (existing) return this.pageRepo.update(String(existing._id), data);
    return this.pageRepo.create({ ...data, entityType: entityType as any, entityId: entityId as any });
  }

  async generateSitemap() {
    const xml = await sitemapService.generateSitemapXML();
    await this.cache.set(CACHE_KEYS.SITEMAP, xml, 86400);
    return xml;
  }

  async listRedirects() { return this.redirectRepo.find({}); }
  async createRedirect(data: any) { return this.redirectRepo.create(data); }
  async deleteRedirect(id: string) { return this.redirectRepo.delete(id); }
}
