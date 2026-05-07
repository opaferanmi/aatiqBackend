import { Request, Response, NextFunction } from "express";
import { PageSEO } from "@/models/PageSEO";
import { sitemapService } from "@/services/shared/SitemapService";
import { CacheService } from "@/services/shared/CacheService";
import { CACHE_KEYS } from "@/utils/constants";
import { sendSuccessResponse } from "@/utils/helpers";

const cache = new CacheService();

export class SEOController {
  getMeta = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const slug = req.params.slug as string;
      const cached = await cache.getJSON<any>(CACHE_KEYS.PAGE_SEO(slug));
      if (cached) return sendSuccessResponse(res, { seo: cached });
      const seo = await PageSEO.findOne({ pageSlug: slug }).exec();
      if (seo) await cache.setJSON(CACHE_KEYS.PAGE_SEO(slug), seo, 86400);
      return sendSuccessResponse(res, { seo });
    } catch (err) {
      next(err);
    }
  };

  getSitemap = async (_req: Request, res: Response, next: NextFunction) => {
    try {
      let xml = await cache.get(CACHE_KEYS.SITEMAP);
      if (!xml) {
        xml = await sitemapService.generateSitemapXML();
        await cache.set(CACHE_KEYS.SITEMAP, xml, 86400);
      }
      res.setHeader("Content-Type", "application/xml");
      return res.send(xml);
    } catch (err) {
      next(err);
    }
  };

  getRobots = async (_req: Request, res: Response, next: NextFunction) => {
    try {
      res.setHeader("Content-Type", "text/plain");
      return res.send(sitemapService.generateRobotsTxt());
    } catch (err) {
      next(err);
    }
  };
}
