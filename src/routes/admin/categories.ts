import { Router } from "express";
import { AdminCategoryController } from "@/controllers/admin/AdminCategoryController";
import { adminAuth } from "@/middlewares/admin/auth";
import { requirePermission } from "@/middlewares/admin/rolePermission";
import { validate } from "@/middlewares/shared/validation";
import {
  createCategorySchema,
  updateCategorySchema,
  createSubcategorySchema,
  updateSubcategorySchema,
  ageRangeSchema,
} from "@/validations/admin/categoryValidation";
import { ADMIN_PERMISSIONS } from "@/utils/constants";

const router = Router();
const ctrl = new AdminCategoryController();

router.use(adminAuth);

router.get(
  "/",
  requirePermission(ADMIN_PERMISSIONS.VIEW_CATEGORIES),
  ctrl.list,
);
router.post(
  "/",
  requirePermission(ADMIN_PERMISSIONS.CREATE_CATEGORY),
  validate(createCategorySchema),
  ctrl.create,
);
router.get(
  "/:id",
  requirePermission(ADMIN_PERMISSIONS.VIEW_CATEGORIES),
  ctrl.getCategory,
);
router.put(
  "/:id",
  requirePermission(ADMIN_PERMISSIONS.EDIT_CATEGORY),
  validate(updateCategorySchema),
  ctrl.update,
);
router.delete(
  "/:id",
  requirePermission(ADMIN_PERMISSIONS.DELETE_CATEGORY),
  ctrl.delete,
);

router.post(
  "/:categoryId/subcategories",
  requirePermission(ADMIN_PERMISSIONS.CREATE_CATEGORY),
  validate(createSubcategorySchema),
  ctrl.createSub,
);
router.put(
  "/:categoryId/subcategories/:subId",
  requirePermission(ADMIN_PERMISSIONS.EDIT_CATEGORY),
  validate(updateSubcategorySchema),
  ctrl.updateSub,
);
router.delete(
  "/:categoryId/subcategories/:subId",
  requirePermission(ADMIN_PERMISSIONS.DELETE_CATEGORY),
  ctrl.deleteSub,
);

// re-export age range routes via separate file too; but provide here for convenience
export default router;

export const ageRangeRouter = (() => {
  const r = Router();
  r.use(adminAuth);
  r.get(
    "/",
    requirePermission(ADMIN_PERMISSIONS.VIEW_CATEGORIES),
    ctrl.listAgeRanges,
  );
  r.post(
    "/",
    requirePermission(ADMIN_PERMISSIONS.CREATE_CATEGORY),
    validate(ageRangeSchema),
    ctrl.createAgeRange,
  );
  r.put(
    "/:id",
    requirePermission(ADMIN_PERMISSIONS.EDIT_CATEGORY),
    ctrl.updateAgeRange,
  );
  r.delete(
    "/:id",
    requirePermission(ADMIN_PERMISSIONS.DELETE_CATEGORY),
    ctrl.deleteAgeRange,
  );
  return r;
})();
