import { Router } from "express";
import { PageController } from "@/controllers/client/PageController";

const router = Router();
const ctrl = new PageController();

router.get("/home", ctrl.getHome);
router.get("/:slug", ctrl.getPage);

export default router;
