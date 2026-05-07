import { Router } from "express";
import { AdminSEOController } from "@/controllers/admin/AdminSEOController";
import { adminAuth } from "@/middlewares/admin/auth";
import { requirePermission } from "@/middlewares/admin/rolePermission";
import { validate } from "@/middlewares/shared/validation";
import { globalSEOSchema, pageSEOSchema, redirectSchema } from "@/validations/admin/seoValidation";
import { ADMIN_PERMISSIONS } from "@/utils/constants";

const router = Router();
const ctrl = new AdminSEOController();
router.use(adminAuth);

router.get("/global", requirePermission(ADMIN_PERMISSIONS.VIEW_SEO_SETTINGS), ctrl.getGlobal);
router.put("/global", requirePermission(ADMIN_PERMISSIONS.EDIT_GLOBAL_SEO), validate(globalSEOSchema), ctrl.upsertGlobal);

router.get("/pages", requirePermission(ADMIN_PERMISSIONS.VIEW_SEO_SETTINGS), ctrl.listPages);
router.post("/pages", requirePermission(ADMIN_PERMISSIONS.EDIT_PAGE_SEO), validate(pageSEOSchema), ctrl.createPageSEO);
router.put("/pages/:id", requirePermission(ADMIN_PERMISSIONS.EDIT_PAGE_SEO), ctrl.updatePageSEO);

router.get("/products/:productId", requirePermission(ADMIN_PERMISSIONS.VIEW_SEO_SETTINGS), ctrl.getProductSEO);
router.put("/products/:productId", requirePermission(ADMIN_PERMISSIONS.EDIT_PRODUCT_SEO), ctrl.upsertProductSEO);

router.get("/categories/:categoryId", requirePermission(ADMIN_PERMISSIONS.VIEW_SEO_SETTINGS), ctrl.getCategorySEO);
router.put("/categories/:categoryId", requirePermission(ADMIN_PERMISSIONS.EDIT_CATEGORY_SEO), ctrl.upsertCategorySEO);

router.post("/generate-sitemap", requirePermission(ADMIN_PERMISSIONS.GENERATE_SITEMAP), ctrl.generateSitemap);

router.get("/redirects", requirePermission(ADMIN_PERMISSIONS.MANAGE_REDIRECTS), ctrl.listRedirects);
router.post("/redirects", requirePermission(ADMIN_PERMISSIONS.MANAGE_REDIRECTS), validate(redirectSchema), ctrl.createRedirect);
router.delete("/redirects/:id", requirePermission(ADMIN_PERMISSIONS.MANAGE_REDIRECTS), ctrl.deleteRedirect);

export default router;
