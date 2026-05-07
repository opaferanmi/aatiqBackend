import { Router } from "express";
import { AdminProductController } from "@/controllers/admin/AdminProductController";
import { adminAuth } from "@/middlewares/admin/auth";
import { requirePermission } from "@/middlewares/admin/rolePermission";
import { auditLog } from "@/middlewares/admin/auditLog";
import { validate } from "@/middlewares/shared/validation";
import {
  createProductSchema,
  updateProductSchema,
} from "@/validations/admin/productValidation";
import { ADMIN_PERMISSIONS } from "@/utils/constants";

const router = Router();
const ctrl = new AdminProductController();

router.use(adminAuth);
router.get("/", requirePermission(ADMIN_PERMISSIONS.VIEW_PRODUCTS), ctrl.list);
router.get(
  "/:id",
  requirePermission(ADMIN_PERMISSIONS.VIEW_PRODUCTS),
  ctrl.getById,
);
router.post(
  "/",
  requirePermission(ADMIN_PERMISSIONS.CREATE_PRODUCT),
  validate(createProductSchema),
  auditLog("CREATE_PRODUCT"),
  ctrl.create,
);
router.put(
  "/:id",
  requirePermission(ADMIN_PERMISSIONS.EDIT_PRODUCT),
  validate(updateProductSchema),
  auditLog("UPDATE_PRODUCT"),
  ctrl.update,
);
router.delete(
  "/:id",
  requirePermission(ADMIN_PERMISSIONS.DELETE_PRODUCT),
  auditLog("DELETE_PRODUCT"),
  ctrl.delete,
);

export default router;
