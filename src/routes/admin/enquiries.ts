import { Router } from "express";
import { AdminEnquiryController } from "@/controllers/admin/AdminEnquiryController";
import { adminAuth } from "@/middlewares/admin/auth";
import { requirePermission } from "@/middlewares/admin/rolePermission";
import { ADMIN_PERMISSIONS } from "@/utils/constants";

const router = Router();
const ctrl = new AdminEnquiryController();
router.use(adminAuth);

router.get("/", requirePermission(ADMIN_PERMISSIONS.VIEW_ENQUIRIES), ctrl.list);
router.get("/stats", requirePermission(ADMIN_PERMISSIONS.VIEW_ENQUIRIES), ctrl.stats);
router.get("/export", requirePermission(ADMIN_PERMISSIONS.EXPORT_ENQUIRIES), ctrl.exportCSV);
router.get("/:id", requirePermission(ADMIN_PERMISSIONS.VIEW_ENQUIRIES), ctrl.getById);
router.put("/:id/status", requirePermission(ADMIN_PERMISSIONS.VIEW_ENQUIRIES), ctrl.updateStatus);
router.delete("/:id", requirePermission(ADMIN_PERMISSIONS.DELETE_ENQUIRY), ctrl.delete);

export default router;
