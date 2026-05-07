import Joi from "joi";

export const productListFilterSchema = Joi.object({
  type: Joi.string().valid("antique", "jewelry", "coin").optional(),
  categoryId: Joi.string().hex().length(24).optional(),
  subcategoryId: Joi.string().hex().length(24).optional(),
  ageRangeId: Joi.string().hex().length(24).optional(),
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(100).default(12),
  sort: Joi.string().valid("new", "featured", "price", "price_desc").optional(),
});
