import { Router } from "express";
import { AdminContentController } from "@/controllers/admin/AdminContentController";
import { adminAuth } from "@/middlewares/admin/auth";
import { requirePermission } from "@/middlewares/admin/rolePermission";
import { validate } from "@/middlewares/shared/validation";
import { homepageContentSchema, pageContentSchema } from "@/validations/admin/contentValidation";
import { ADMIN_PERMISSIONS } from "@/utils/constants";

const router = Router();
const ctrl = new AdminContentController();
router.use(adminAuth);

router.get("/homepage", requirePermission(ADMIN_PERMISSIONS.VIEW_CONTENT), ctrl.getHomepage);
router.put("/homepage", requirePermission(ADMIN_PERMISSIONS.EDIT_HOMEPAGE), validate(homepageContentSchema), ctrl.upsertHomepage);

router.get("/pages/:slug", requirePermission(ADMIN_PERMISSIONS.VIEW_CONTENT), ctrl.getPage);
router.put("/pages/:slug", requirePermission(ADMIN_PERMISSIONS.EDIT_STATIC_PAGES), ctrl.upsertPage);
router.post("/pages", requirePermission(ADMIN_PERMISSIONS.EDIT_STATIC_PAGES), validate(pageContentSchema), ctrl.createPage);

export default router;
