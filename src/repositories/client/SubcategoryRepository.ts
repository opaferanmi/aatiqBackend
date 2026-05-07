import { BaseRepository } from "../BaseRepository";
import { Subcategory, ISubcategory } from "@/models/Subcategory";

export class SubcategoryRepository extends BaseRepository<ISubcategory> {
  constructor() { super(Subcategory); }
  async findByCategory(categoryId: string) {
    return this.find({ categoryId, isActive: true, deletedAt: null }, undefined, undefined, undefined, { displayOrder: 1 });
  }
  async findBySlug(slug: string) { return this.findOne({ slug, deletedAt: null }); }
}
