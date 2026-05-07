import { UploadService } from "@/services/shared/UploadService";
import { sendSuccessResponse } from "@/utils/helpers";
import { Response, NextFunction } from "express";
import { Request } from "express";

export class UploadController {
  constructor(private uploadService: UploadService) {}

  getSignature = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const folder = req.body.folder || `aatiq_admin_uploads`;
      const result = this.uploadService.generateSignature({ folder });
      return sendSuccessResponse(res, result, "Upload signature generated");
    } catch (error) {
      next(error);
    }
  };

  deleteAsset = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { publicId } = req.body as { publicId: string };
      await this.uploadService.deleteAsset(publicId);
      return sendSuccessResponse(res, null, "Asset deleted");
    } catch (error) {
      next(error);
    }
  };
}
