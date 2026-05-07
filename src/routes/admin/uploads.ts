import { UploadController } from "@/controllers/UploadController";
import { adminAuth } from "@/middlewares/admin/auth";
import { UploadService } from "@/services/shared/UploadService";
import { Router } from "express";


const router = Router();

const uploadService = new UploadService();
const uploadController = new UploadController(uploadService);

// GET /api/upload/signature  — call this before uploading from the frontend
// router.get("/signature", requireAuth, uploadController.getSignature);

router.post("/signature", adminAuth, uploadController.getSignature);

// DELETE /api/upload/asset   — call this when removing an image (e.g. profile pic change)
// router.delete("/asset", requireAuth, uploadController.deleteAsset);

export default router;