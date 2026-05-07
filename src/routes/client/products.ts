import { Router } from "express";
import { ProductController } from "@/controllers/client/ProductController";

const router = Router();
const ctrl = new ProductController();

router.get("/", ctrl.getProducts);
router.get("/featured", ctrl.getFeatured);
router.get("/highlights", ctrl.getHighlights);
router.get("/related/:id", ctrl.getRelated);
router.get("/slug/:slug", ctrl.getProductBySlug);
router.get("/:id", ctrl.getProductById);

export default router;
