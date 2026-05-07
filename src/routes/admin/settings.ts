import { Router } from "express";
import { AdminSettingsController } from "@/controllers/admin/AdminSettingsController";
import { adminAuth } from "@/middlewares/admin/auth";
import {
  requirePermission,
  requireRole,
} from "@/middlewares/admin/rolePermission";
import { validate } from "@/middlewares/shared/validation";
import {
  siteSettingsSchema,
  adminUserCreateSchema,
  adminUserUpdateSchema,
} from "@/validations/admin/settingsValidation";
import { ADMIN_PERMISSIONS, ADMIN_ROLES } from "@/utils/constants";

const router = Router();
const ctrl = new AdminSettingsController();
router.use(adminAuth);

router.get(
  "/site",
  requirePermission(ADMIN_PERMISSIONS.MANAGE_SETTINGS),
  ctrl.getSite,
);
router.put(
  "/site",
  requirePermission(ADMIN_PERMISSIONS.MANAGE_SETTINGS),
  validate(siteSettingsSchema),
  ctrl.upsertSite,
);

router.get(
  "/admin-users",
  requireRole(ADMIN_ROLES.SUPERADMIN),
  ctrl.listAdminUsers,
);
router.post(
  "/admin-users",
  requireRole(ADMIN_ROLES.SUPERADMIN),
  validate(adminUserCreateSchema),
  ctrl.createAdminUser,
);
router.put(
  "/admin-users/:id",
  requireRole(ADMIN_ROLES.SUPERADMIN),
  validate(adminUserUpdateSchema),
  ctrl.updateAdminUser,
);
router.delete(
  "/admin-users/:id",
  requireRole(ADMIN_ROLES.SUPERADMIN),
  ctrl.deleteAdminUser,
);

export default router;
