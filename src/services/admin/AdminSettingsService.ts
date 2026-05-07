import { AdminSettingsRepository, AdminUserRepository } from "@/repositories/admin/AdminSettingsRepository";
import { CacheService } from "@/services/shared/CacheService";
import { CACHE_KEYS, ROLE_PERMISSIONS } from "@/utils/constants";
import bcrypt from "bcryptjs";
import { AppError } from "@/middlewares/shared/errorHandler";
import { HTTP_STATUS, ERROR_CODES } from "@/utils/constants";

export class AdminSettingsService {
  constructor(
    private repo: AdminSettingsRepository = new AdminSettingsRepository(),
    private userRepo: AdminUserRepository = new AdminUserRepository(),
    private cache: CacheService = new CacheService()
  ) {}

  async getSiteSettings() { return this.repo.getOne(); }

  async upsertSiteSettings(data: any) {
    const existing = await this.repo.getOne();
    let res;
    if (existing) res = await this.repo.update(String(existing._id), data);
    else res = await this.repo.create(data);
    await this.cache.delete(CACHE_KEYS.SITE_SETTINGS);
    return res;
  }

  async listAdminUsers() {
    return this.userRepo.find({ deletedAt: null }, { password: 0 });
  }

  async createAdminUser(data: any) {
    const existing = await this.userRepo.findByEmail(data.email);
    if (existing) throw new AppError("Email already exists", HTTP_STATUS.CONFLICT, ERROR_CODES.DUPLICATE_ENTRY);
    const hashed = await bcrypt.hash(data.password, 10);
    const perms = data.permissions && data.permissions.length ? data.permissions : ROLE_PERMISSIONS[data.role] || [];
    const user = await this.userRepo.create({ ...data, password: hashed, permissions: perms });
    const obj = user.toObject();
    delete (obj as any).password;
    return obj;
  }

  async updateAdminUser(id: string, data: any) {
    if (data.password) data.password = await bcrypt.hash(data.password, 10);
    const u = await this.userRepo.update(id, data);
    if (!u) throw new AppError("Admin user not found", HTTP_STATUS.NOT_FOUND, ERROR_CODES.NOT_FOUND);
    const obj = u.toObject();
    delete (obj as any).password;
    return obj;
  }

  async deleteAdminUser(id: string) {
    return this.userRepo.softDelete(id);
  }
}
