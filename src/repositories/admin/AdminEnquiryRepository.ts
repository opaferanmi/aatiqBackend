import { BaseRepository } from "../BaseRepository";
import { Enquiry, IEnquiry } from "@/models/Enquiry";

export class AdminEnquiryRepository extends BaseRepository<IEnquiry> {
  constructor() { super(Enquiry); }

  async statusCounts(): Promise<{ total: number; new: number; contacted: number; archived: number; unread: number }> {
    const [total, newCount, contacted, archived, unread] = await Promise.all([
      this.model.countDocuments({}).exec(),
      this.model.countDocuments({ status: "new" }).exec(),
      this.model.countDocuments({ status: "contacted" }).exec(),
      this.model.countDocuments({ status: "archived" }).exec(),
      this.model.countDocuments({ isRead: false }).exec(),
    ]);
    return { total, new: newCount, contacted, archived, unread };
  }
}
