import { Router } from "express";
import { AdminDashboardController } from "@/controllers/admin/AdminDashboardController";
import { adminAuth } from "@/middlewares/admin/auth";

const router = Router();
const ctrl = new AdminDashboardController();
router.use(adminAuth);

router.get("/stats", ctrl.stats);

export default router;
