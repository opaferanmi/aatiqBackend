import Joi from "joi";

const imageSchema = Joi.object({
  url: Joi.string().uri().required(),
  caption: Joi.string().allow("", null),
  isPrimary: Joi.boolean(),
  displayOrder: Joi.number().integer(),
});

export const createProductSchema = Joi.object({
  title: Joi.string().required(),
  description: Joi.string().required(),
  itemNumber: Joi.string().required(),
  productType: Joi.string().valid("antique", "jewelry", "coin").required(),
  categoryId: Joi.string().hex().length(24).required(),
  subcategoryId: Joi.string().hex().length(24).optional().allow(""),
  price: Joi.number().min(0).required(),
  priceDisplay: Joi.string().optional(),
  images: Joi.array().items(imageSchema).min(1).required(),
  specifications: Joi.object().optional(),
  ageRangeId: Joi.string().hex().length(24).optional().allow(""),
  ageRangeLabel: Joi.string().optional().allow(""),
  yearEstimate: Joi.object({
    startYear: Joi.number().optional(),
    endYear: Joi.number().optional(),
  }).optional(),
  slug: Joi.string().optional(),
  isFeatured: Joi.boolean().default(false),
  isHighlight: Joi.boolean().default(false),
  isAvailable: Joi.boolean().default(true),
  relatedProductIds: Joi.array().items(Joi.string().hex().length(24)).optional(),
  displayOrder: Joi.number().optional(),
});

export const updateProductSchema = createProductSchema.fork(
  Object.keys(createProductSchema.describe().keys),
  (s) => s.optional()
);
