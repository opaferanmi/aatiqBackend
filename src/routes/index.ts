import { Router } from "express";
import productsRouter from "./client/products";
import categoriesRouter from "./client/categories";
import subcategoriesRouter from "./client/subcategories";
import filtersRouter from "./client/filters";
import enquiriesRouter from "./client/enquiries";
import pagesRouter from "./client/pages";
import seoRouter from "./client/seo";

import adminAuthRouter from "./admin/auth";
import adminProductsRouter from "./admin/products";
import adminCategoriesRouter, { ageRangeRouter } from "./admin/categories";
import adminSEORouter from "./admin/seo";
import adminEnquiriesRouter from "./admin/enquiries";
import adminContentRouter from "./admin/content";
import adminSettingsRouter from "./admin/settings";
import adminDashboardRouter from "./admin/dashboard";
import adminUploadsRouter from "./admin/uploads";

const router = Router();

// Client (public)
router.use("/products", productsRouter);
router.use("/categories", categoriesRouter);
router.use("/subcategories", subcategoriesRouter);
router.use("/filters", filtersRouter);
router.use("/enquiries", enquiriesRouter);
router.use("/pages", pagesRouter);
router.use("/seo", seoRouter);


// Admin (protected)
router.use("/admin/auth", adminAuthRouter);
router.use("/admin/products", adminProductsRouter);
router.use("/admin/categories", adminCategoriesRouter);
router.use("/admin/age-ranges", ageRangeRouter);
router.use("/admin/seo", adminSEORouter);
router.use("/admin/enquiries", adminEnquiriesRouter);
router.use("/admin/content", adminContentRouter);
router.use("/admin/settings", adminSettingsRouter);
router.use("/admin/dashboard", adminDashboardRouter);
router.use("/admin/uploads", adminUploadsRouter);

router.get("/health", (_req, res) => res.json({ success: true, status: "ok", timestamp: new Date().toISOString() }));

export default router;
