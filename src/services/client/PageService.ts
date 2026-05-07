import { HomepageContent } from "@/models/HomepageContent";
import { PageContent } from "@/models/PageContent";
import { Product } from "@/models/Product";
import { CacheService } from "@/services/shared/CacheService";
import { CACHE_KEYS } from "@/utils/constants";
import { env } from "@/config/env";

export class PageService {
  constructor(private cache: CacheService = new CacheService()) {}

  async getHomepage() {
    const cached = await this.cache.getJSON<any>(CACHE_KEYS.HOMEPAGE_CONTENT);
    // if (cached) return cached;
    const content = await HomepageContent.findOne().exec();
    let featured: any[] = [];
    if (content?.featuredProductIds?.length) {
      featured = await Product.find({
        _id: { $in: content.featuredProductIds },
      }).exec();
    }
    const result = {
      ...(content?.toObject() || {}),
      featuredProducts: featured,
    };
    await this.cache.setJSON(
      CACHE_KEYS.HOMEPAGE_CONTENT,
      result,
      env.CACHE_TTL_HOMEPAGE,
    );
    return result;
  }

  async getPage(slug: string) {
    const key = CACHE_KEYS.PAGE_CONTENT(slug);
    const cached = await this.cache.getJSON<any>(key);
    // if (cached) return cached;
    const page = await PageContent.findOne({
      pageSlug: slug,
      isPublished: true,
    }).exec();
    if (page) await this.cache.setJSON(key, page, 86400);
    return page;
  }
}
