import { Router } from "express";
import { CategoryController } from "@/controllers/client/CategoryController";

const router = Router();
const ctrl = new CategoryController();

router.get("/by-category/:categoryId", ctrl.getSubcategoriesByCategory);
router.get("/slug/:slug", ctrl.getSubcategoryBySlug);
router.get("/:id", ctrl.getSubcategoryById);

export default router;
