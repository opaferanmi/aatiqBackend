import { Product } from "@/models/Product";
import { Category } from "@/models/Category";
import { Subcategory } from "@/models/Subcategory";
import { PageContent } from "@/models/PageContent";
import { env } from "@/config/env";
import { Sitemap } from "@/models/Sitemap";

export class SitemapService {
  async generateSitemapXML(): Promise<string> {
    const base = env.BASE_URL.replace(/\/$/, "");
    const urls: { loc: string; lastmod?: string; priority?: number }[] = [];

    urls.push({ loc: `${base}/`, priority: 1.0 });

    const pages = await PageContent.find({ isPublished: true }).exec();
    pages.forEach((p) => urls.push({ loc: `${base}/${p.pageSlug}`, lastmod: p.updatedAt.toISOString(), priority: 0.7 }));

    const cats = await Category.find({ isActive: true, deletedAt: null }).exec();
    cats.forEach((c) => urls.push({ loc: `${base}/categories/${c.slug}`, lastmod: c.updatedAt.toISOString(), priority: 0.8 }));

    const subs = await Subcategory.find({ isActive: true, deletedAt: null }).exec();
    subs.forEach((s) => urls.push({ loc: `${base}/subcategories/${s.slug}`, lastmod: s.updatedAt.toISOString(), priority: 0.7 }));

    const prods = await Product.find({ deletedAt: null, isAvailable: true }).exec();
    prods.forEach((p) => urls.push({ loc: `${base}/products/${p.slug}`, lastmod: p.updatedAt.toISOString(), priority: 0.6 }));

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url>
    <loc>${u.loc}</loc>
    ${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ""}
    ${u.priority ? `<priority>${u.priority}</priority>` : ""}
  </url>`).join("\n")}
</urlset>`;

    await Sitemap.create({ xml, urlCount: urls.length, generatedAt: new Date() });
    return xml;
  }

  generateRobotsTxt(): string {
    const base = env.BASE_URL.replace(/\/$/, "");
    return `User-agent: *
Allow: /
Disallow: /admin
Disallow: /api/

Sitemap: ${base}/api/v1/seo/sitemap.xml
`;
  }
}

export const sitemapService = new SitemapService();
