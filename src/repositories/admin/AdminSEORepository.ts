import { BaseRepository } from "../BaseRepository";
import { PageSEO, IPageSEO } from "@/models/PageSEO";
import { SEOSettings, ISEOSettings } from "@/models/SEOSettings";
import { Redirect, IRedirect } from "@/models/Redirect";

export class AdminPageSEORepository extends BaseRepository<IPageSEO> {
  constructor() { super(PageSEO); }
  async findBySlug(slug: string) { return this.findOne({ pageSlug: slug }); }
  async findByEntity(entityType: string, entityId: string) {
    return this.findOne({ entityType: entityType as any, entityId: entityId as any });
  }
}

export class AdminSEOSettingsRepository extends BaseRepository<ISEOSettings> {
  constructor() { super(SEOSettings); }
  async getOne() { return this.model.findOne().exec(); }
}

export class AdminRedirectRepository extends BaseRepository<IRedirect> {
  constructor() { super(Redirect); }
}
