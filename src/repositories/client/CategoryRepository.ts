import { BaseRepository } from "../BaseRepository";
import { Category, ICategory } from "@/models/Category";

export class CategoryRepository extends BaseRepository<ICategory> {
  constructor() { super(Category); }
  async findActive() { return this.find({ isActive: true, deletedAt: null }, undefined, undefined, undefined, { displayOrder: 1 }); }
  async findBySlug(slug: string) { return this.findOne({ slug, deletedAt: null }); }
}
