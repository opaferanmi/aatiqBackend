import { Router } from "express";
import { AdminAuthController } from "@/controllers/admin/AdminAuthController";
import { validate } from "@/middlewares/shared/validation";
import { loginSchema, refreshTokenSchema } from "@/validations/admin/authValidation";
import { authLimiter } from "@/middlewares/shared/rateLimiter";
import { adminAuth } from "@/middlewares/admin/auth";

const router = Router();
const ctrl = new AdminAuthController();

router.post("/login", authLimiter, validate(loginSchema), ctrl.login);
router.post("/logout", ctrl.logout);
router.post("/refresh-token", validate(refreshTokenSchema), ctrl.refresh);
router.get("/me", adminAuth, ctrl.me);
router.post("/change-password", adminAuth, ctrl.changePassword);

export default router;
