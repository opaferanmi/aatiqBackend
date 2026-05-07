import { BaseRepository } from "../BaseRepository";
import { PageContent, IPageContent } from "@/models/PageContent";

export class PageContentRepository extends BaseRepository<IPageContent> {
  constructor() { super(PageContent); }
  async findBySlug(slug: string) { return this.findOne({ pageSlug: slug, isPublished: true }); }
}
