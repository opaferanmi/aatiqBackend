import { Request, Response, NextFunction } from "express";
import { EnquiryService } from "@/services/client/EnquiryService";
import { sendSuccessResponse } from "@/utils/helpers";
import { HTTP_STATUS } from "@/utils/constants";

export class EnquiryController {
  constructor(private service: EnquiryService = new EnquiryService()) {}

  create = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const enquiry = await this.service.createEnquiry(req.body, {
        ip: req.ip, ua: req.headers["user-agent"],
      });
      return sendSuccessResponse(res, { enquiryId: enquiry._id }, "Enquiry submitted successfully", HTTP_STATUS.CREATED);
    } catch (err) { next(err); }
  };
}
