import { BaseRepository } from "../BaseRepository";
import { SiteSettings, ISiteSettings } from "@/models/SiteSettings";
import { AdminUser, IAdminUser } from "@/models/AdminUser";

export class AdminSettingsRepository extends BaseRepository<ISiteSettings> {
  constructor() { super(SiteSettings); }
  async getOne() { return this.model.findOne().exec(); }
}

export class AdminUserRepository extends BaseRepository<IAdminUser> {
  constructor() { super(AdminUser); }
  async findByEmail(email: string) { return this.findOne({ email, deletedAt: null }); }
}
