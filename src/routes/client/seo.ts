import { Router } from "express";
import { SEOController } from "@/controllers/client/SEOController";

const router = Router();
const ctrl = new SEOController();

router.get("/meta/:slug", ctrl.getMeta);
router.get("/sitemap.xml", ctrl.getSitemap);
router.get("/robots.txt", ctrl.getRobots);

export default router;
