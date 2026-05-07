import { ProductRepository } from "@/repositories/client/ProductRepository";
import { CacheService } from "@/services/shared/CacheService";
import { CACHE_KEYS } from "@/utils/constants";
import { env } from "@/config/env";
import { FilterQuery } from "mongoose";
import { IProduct } from "@/models/Product";

export class ProductService {
  constructor(
    private repo: ProductRepository = new ProductRepository(),
    private cache: CacheService = new CacheService(),
  ) {}

  private buildQuery(filters: any): FilterQuery<IProduct> {
    const q: FilterQuery<IProduct> = { deletedAt: null, isAvailable: true };
    if (filters.type) q.productType = filters.type;
    if (filters.categoryId) q.categoryId = filters.categoryId;
    if (filters.subcategoryId) q.subcategoryId = filters.subcategoryId;
    if (filters.ageRangeId) q.ageRangeId = filters.ageRangeId;
    return q;
  }

  private buildSort(sort?: string): Record<string, 1 | -1> {
    switch (sort) {
      case "featured":
        return { isFeatured: -1, displayOrder: 1, createdAt: -1 };
      case "price":
        return { price: 1 };
      case "price_desc":
        return { price: -1 };
      case "new":
      default:
        return { createdAt: -1 };
    }
  }

  async getProducts(filters: any) {
    const cacheKey = `products:list:${Buffer.from(JSON.stringify(filters)).toString("base64")}`;
    const cached = await this.cache.getJSON<any>(cacheKey);
    if (cached) return cached;

    const query = this.buildQuery(filters);
    const { data, total } = await this.repo.findWithPagination(
      query,
      filters.page,
      filters.limit,
      this.buildSort(filters.sort),
    );

    const result = { products: data, total, filters: {} };
    await this.cache.setJSON(cacheKey, result, env.CACHE_TTL_PRODUCT);
    return result;
  }

  async getProductById(id: string) {
    const key = CACHE_KEYS.PRODUCT(id);
    const cached = await this.cache.getJSON<any>(key);
    if (cached) return cached;
    const product = await this.repo.findById(id);
    if (product) await this.cache.setJSON(key, product, env.CACHE_TTL_PRODUCT);
    return product;
  }

  async getProductBySlug(slug: string) {
    return this.repo.findBySlug(slug);
  }

  async getFeatured(limit = 6) {
    return this.repo.findFeatured(limit);
  }
  async getHighlights(limit = 6) {
    return this.repo.findHighlights(limit);
  }

  async getRelated(id: string, limit = 6) {
    const product = await this.repo.findById(id);
    if (!product) return [];
    if (product.relatedProductIds?.length) {
      return this.repo.findByIds(product.relatedProductIds.map(String));
    }
    return this.repo.findRelated(id, String(product.categoryId), limit);
  }
}
