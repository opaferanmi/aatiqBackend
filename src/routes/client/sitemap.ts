import { SitemapController } from "@/controllers/Sitemapcontroller";
import { Router } from "express";

const router = Router();
const ctrl = new SitemapController();

// GET /sitemap.xml - Returns dynamic sitemap with all products, categories, pages
router.get("/sitemap.xml", ctrl.generateSitemap);

export default router;