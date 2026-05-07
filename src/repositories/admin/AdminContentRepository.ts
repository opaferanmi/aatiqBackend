import { BaseRepository } from "../BaseRepository";
import { HomepageContent, IHomepageContent } from "@/models/HomepageContent";
import { PageContent, IPageContent } from "@/models/PageContent";

export class AdminHomepageRepository extends BaseRepository<IHomepageContent> {
  constructor() { super(HomepageContent); }
  async getOne() { return this.model.findOne().exec(); }
}

export class AdminPageContentRepository extends BaseRepository<IPageContent> {
  constructor() { super(PageContent); }
  async findBySlug(slug: string) { return this.findOne({ pageSlug: slug }); }
}
