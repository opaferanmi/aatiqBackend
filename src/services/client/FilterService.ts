import { AgeRange } from "@/models/AgeRange";
import { Category } from "@/models/Category";
import { Subcategory } from "@/models/Subcategory";
import { CacheService } from "@/services/shared/CacheService";
import { CACHE_KEYS } from "@/utils/constants";

export class FilterService {
  constructor(private cache: CacheService = new CacheService()) {}

  async getAgeRanges() {
    const cached = await this.cache.getJSON<any>(CACHE_KEYS.ALL_AGE_RANGES);
    if (cached) return cached;
    const ranges = await AgeRange.find({ isActive: true }).sort({ displayOrder: 1, startYear: 1 }).exec();
    await this.cache.setJSON(CACHE_KEYS.ALL_AGE_RANGES, ranges, 86400);
    return ranges;
  }

  async getFiltersByCategory(categoryId: string) {
    const [category, subcategories, ageRanges] = await Promise.all([
      Category.findById(categoryId).exec(),
      Subcategory.find({ categoryId, isActive: true }).sort({ displayOrder: 1 }).exec(),
      AgeRange.find({ isActive: true }).sort({ displayOrder: 1 }).exec(),
    ]);
    return { category, subcategories, ageRanges };
  }
}
