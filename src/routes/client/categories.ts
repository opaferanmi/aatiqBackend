import { Router } from "express";
import { CategoryController } from "@/controllers/client/CategoryController";

const router = Router();
const ctrl = new CategoryController();

router.get("/", ctrl.getAll);
router.get("/slug/:slug", ctrl.getBySlug);
router.get("/:id", ctrl.getById);

export default router;
