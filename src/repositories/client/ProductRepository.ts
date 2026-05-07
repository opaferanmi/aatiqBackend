import { BaseRepository } from "../BaseRepository";
import { Product, IProduct } from "@/models/Product";

export class ProductRepository extends BaseRepository<IProduct> {
  constructor() { super(Product); }

  async findBySlug(slug: string): Promise<IProduct | null> {
    return this.findOne({ slug, deletedAt: null });
  }

  async findFeatured(limit = 6): Promise<IProduct[]> {
    return this.find({ isFeatured: true, deletedAt: null, isAvailable: true }, undefined, 0, limit, { displayOrder: 1, createdAt: -1 });
  }

  async findHighlights(limit = 6): Promise<IProduct[]> {
    return this.find({ isHighlight: true, deletedAt: null, isAvailable: true }, undefined, 0, limit, { displayOrder: 1, createdAt: -1 });
  }

  async findByIds(ids: string[]): Promise<IProduct[]> {
    return this.model.find({ _id: { $in: ids }, deletedAt: null }).exec();
  }

  async findRelated(productId: string, categoryId: string, limit = 6): Promise<IProduct[]> {
    return this.model.find({
      _id: { $ne: productId },
      categoryId,
      deletedAt: null,
      isAvailable: true,
    }).limit(limit).sort({ isFeatured: -1, createdAt: -1 }).exec();
  }
}
