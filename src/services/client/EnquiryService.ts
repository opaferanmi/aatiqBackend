import { EnquiryRepository } from "@/repositories/client/EnquiryRepository";
import { Product } from "@/models/Product";
import { SiteSettings } from "@/models/SiteSettings";
import { emailService } from "@/services/shared/EmailService";

export class EnquiryService {
  constructor(private repo: EnquiryRepository = new EnquiryRepository()) {}

  async createEnquiry(data: any, meta: { ip?: string; ua?: string }) {
    let productTitle: string | undefined;
    if (data.productId) {
      const p = await Product.findById(data.productId).select("title").exec();
      productTitle = p?.title;
    }
    const enquiry = await this.repo.create({
      ...data, productTitle, ipAddress: meta.ip, userAgent: meta.ua,
    });

    const settings = await SiteSettings.findOne().exec();
    const adminEmail = settings?.email;
    await emailService.sendEnquiryNotification(enquiry, adminEmail);
    await emailService.sendEnquiryConfirmation(enquiry);
    return enquiry;
  }
}
