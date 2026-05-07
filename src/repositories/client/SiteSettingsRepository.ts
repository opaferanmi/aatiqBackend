import { BaseRepository } from "../BaseRepository";
import { SiteSettings, ISiteSettings } from "@/models/SiteSettings";

export class SiteSettingsRepository extends BaseRepository<ISiteSettings> {
  constructor() { super(SiteSettings); }
  async getSettings() { return this.model.findOne().exec(); }
}
