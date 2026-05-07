import { BaseRepository } from "../BaseRepository";
import { Category, ICategory } from "@/models/Category";
import { Subcategory, ISubcategory } from "@/models/Subcategory";
import { AgeRange, IAgeRange } from "@/models/AgeRange";

export class AdminCategoryRepository extends BaseRepository<ICategory> {
  constructor() { super(Category); }
}

export class AdminSubcategoryRepository extends BaseRepository<ISubcategory> {
  constructor() { super(Subcategory); }
}

export class AdminAgeRangeRepository extends BaseRepository<IAgeRange> {
  constructor() { super(AgeRange); }
}
