import Joi from "joi";

export const createCategorySchema = Joi.object({
  name: Joi.string().required(),
  slug: Joi.string().optional(),
  description: Joi.string().allow("", null),
  image: Joi.string().uri().allow("", null),
  parentCategoryId: Joi.string().hex().length(24).optional(),
  displayOrder: Joi.number().default(0),
  metaDescription: Joi.string().allow("", null),
  metaKeywords: Joi.array().items(Joi.string()).optional(),
  isActive: Joi.boolean().default(true),
});

export const updateCategorySchema = createCategorySchema.fork(["name"], (s) => s.optional());

export const createSubcategorySchema = Joi.object({
  name: Joi.string().required(),
  slug: Joi.string().optional(),
  description: Joi.string().allow("", null),
  image: Joi.string().uri().allow("", null),
  displayOrder: Joi.number().default(0),
  metaDescription: Joi.string().allow("", null),
  metaKeywords: Joi.array().items(Joi.string()).optional(),
  isActive: Joi.boolean().default(true),
});

export const updateSubcategorySchema = createSubcategorySchema.fork(["name"], (s) => s.optional());

export const ageRangeSchema = Joi.object({
  label: Joi.string().required(),
  slug: Joi.string().optional(),
  description: Joi.string().allow("", null),
  startYear: Joi.number().required(),
  endYear: Joi.number().required(),
  displayOrder: Joi.number().default(0),
  isActive: Joi.boolean().default(true),
});
