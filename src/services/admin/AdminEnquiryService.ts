import { AdminEnquiryRepository } from "@/repositories/admin/AdminEnquiryRepository";
import { AppError } from "@/middlewares/shared/errorHandler";
import { HTTP_STATUS, ERROR_CODES } from "@/utils/constants";

export class AdminEnquiryService {
  constructor(private repo: AdminEnquiryRepository = new AdminEnquiryRepository()) {}

  async list(query: any) {
    const { page = 1, limit = 20, status, search } = query;
    const filter: any = {};
    if (status) filter.status = status;
    if (search) filter.$or = [
      { firstName: new RegExp(search, "i") },
      { lastName: new RegExp(search, "i") },
      { email: new RegExp(search, "i") },
    ];
    return this.repo.findWithPagination(filter, parseInt(page), parseInt(limit));
  }

  async getById(id: string) {
    const e = await this.repo.findById(id);
    if (!e) throw new AppError("Enquiry not found", HTTP_STATUS.NOT_FOUND, ERROR_CODES.NOT_FOUND);
    if (!e.isRead) await this.repo.update(id, { isRead: true });
    return e;
  }

  async updateStatus(id: string, status: string, adminNotes?: string, respondedBy?: string) {
    const update: any = { status };
    if (adminNotes) update.adminNotes = adminNotes;
    if (status === "contacted") {
      update.respondedAt = new Date();
      if (respondedBy) update.respondedBy = respondedBy;
    }
    return this.repo.update(id, update);
  }

  async delete(id: string) { return this.repo.delete(id); }

  async exportCSV() {
    const all = await this.repo.find({}, undefined, undefined, undefined, { createdAt: -1 });
    const header = "ID,FirstName,LastName,Email,Phone,Address,Message,Status,CreatedAt\n";
    const rows = all.map((e) => [
      e._id, e.firstName, e.lastName, e.email, e.phone,
      (e.address || "").replace(/[\n,]/g, " "),
      e.message.replace(/[\n,]/g, " "), e.status, e.createdAt.toISOString(),
    ].join(",")).join("\n");
    return header + rows;
  }
}
