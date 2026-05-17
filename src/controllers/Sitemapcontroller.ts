import { Request, Response } from "express";
import { Product } from "@/models/Product";
import { Category } from "@/models/Category";
import { Subcategory } from "@/models/Subcategory";
import { AgeRange } from "@/models/AgeRange";
import { PageContent } from "@/models/PageContent";
import { SEOSettings } from "@/models/SEOSettings";

export class SitemapController {
  
  async generateSitemap(req: Request, res: Response) {
    try {
      // Get base URL from SEOSettings
      const seoSettings = await SEOSettings.findOne();
      const baseUrl = "https://www.aatiq.com";

      // Fetch all data in parallel
      const [products, categories, subcategories, ageRanges, pageContents] =
        await Promise.all([
          Product.find({ deletedAt: null, isAvailable: true }).select(
            "slug updatedAt",
          ),
          Category.find({ deletedAt: null, isActive: true }).select(
            "slug updatedAt",
          ),
          Subcategory.find({ deletedAt: null, isActive: true })
            .select("slug categoryId updatedAt")
            .populate("categoryId", "slug"),
          AgeRange.find({ isActive: true }).select("slug updatedAt"),
          PageContent.find({ isPublished: true }).select("pageSlug updatedAt"),
        ]);

      // Build XML sitemap
      let xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`;

      // Home page (highest priority)
      xml += `
  <url>
    <loc>${baseUrl}</loc>
    <lastmod>${new Date().toISOString().split("T")[0]}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>`;

      // Main listing pages
      const mainPages = [
        { path: "/products", priority: "0.9" },
        { path: "/categories", priority: "0.9" },
        { path: "/age-ranges", priority: "0.8" },
        { path: "/search", priority: "0.7" },
      ];

      mainPages.forEach(({ path, priority }) => {
        xml += `
  <url>
    <loc>${baseUrl}${path}</loc>
    <lastmod>${new Date().toISOString().split("T")[0]}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${priority}</priority>
  </url>`;
      });

      // Products
      products.forEach((product: any) => {
        xml += `
  <url>
    <loc>${baseUrl}/products/${product.slug}</loc>
    <lastmod>${new Date(product.updatedAt).toISOString().split("T")[0]}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>`;
      });

      // Categories
      categories.forEach((category: any) => {
        xml += `
  <url>
    <loc>${baseUrl}/categories/${category.slug}</loc>
    <lastmod>${new Date(category.updatedAt).toISOString().split("T")[0]}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>`;
      });

      // Subcategories - need categorySlug from populated data
      subcategories.forEach((subcategory: any) => {
        const categorySlug = (subcategory.categoryId as any)?.slug;
        if (categorySlug) {
          xml += `
  <url>
    <loc>${baseUrl}/categories/${categorySlug}/${subcategory.slug}</loc>
    <lastmod>${new Date(subcategory.updatedAt).toISOString().split("T")[0]}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>`;
        }
      });

      // Age Ranges
      ageRanges.forEach((ageRange: any) => {
        xml += `
  <url>
    <loc>${baseUrl}/age-ranges/${ageRange.slug}</loc>
    <lastmod>${new Date(ageRange.updatedAt).toISOString().split("T")[0]}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>`;
      });

      // Page Content (static pages like /about, /contact, /terms, /privacy)
      pageContents.forEach((page: any) => {
        xml += `
  <url>
    <loc>${baseUrl}/${page.pageSlug}</loc>
    <lastmod>${new Date(page.updatedAt).toISOString().split("T")[0]}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>`;
      });

      xml += `
</urlset>`;

      // Return as XML
      res.type("application/xml");
      res.send(xml);
    } catch (error) {
      console.error("Sitemap generation error:", error);
      res
        .status(500)
        .json({ success: false, error: "Failed to generate sitemap" });
    }
  }
}
