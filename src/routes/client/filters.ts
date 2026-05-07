import { Router } from "express";
import { FilterController } from "@/controllers/client/FilterController";

const router = Router();
const ctrl = new FilterController();

router.get("/age-ranges", ctrl.getAgeRanges);
router.get("/by-category/:categoryId", ctrl.getByCategory);

export default router;
