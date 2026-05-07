import { Router } from "express";
import { EnquiryController } from "@/controllers/client/EnquiryController";
import { validate } from "@/middlewares/shared/validation";
import { createEnquirySchema } from "@/validations/client/enquiryValidation";
import { enquiryLimiter } from "@/middlewares/shared/rateLimiter";

const router = Router();
const ctrl = new EnquiryController();

router.post("/", enquiryLimiter, validate(createEnquirySchema), ctrl.create);

export default router;
