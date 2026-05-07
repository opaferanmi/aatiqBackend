import Joi from "joi";

export const homepageContentSchema = Joi.object({
  heroSlideshow: Joi.array().items(
    Joi.object({
      image: Joi.string().uri().required(),
      title: Joi.string().allow("", null),
      subtitle: Joi.string().allow("", null),
      displayOrder: Joi.number().default(0),
    })
  ).optional(),
  sections: Joi.array().items(
    Joi.object({
      title: Joi.string().required(),
      subtitle: Joi.string().allow("", null),
      description: Joi.string().allow("", null),
      image: Joi.string().uri().allow("", null),
      content: Joi.string().allow("", null),
      sectionType: Joi.string().required(),
      displayOrder: Joi.number().default(0),
      isVisible: Joi.boolean().default(true),
    })
  ).optional(),
  featuredProductIds: Joi.array().items(Joi.string().hex().length(24)).optional(),
  ctaButtons: Joi.array().items(
    Joi.object({
      text: Joi.string().required(),
      url: Joi.string().required(),
      style: Joi.string().valid("primary", "secondary").optional(),
    })
  ).optional(),
});

export const pageContentSchema = Joi.object({
  pageSlug: Joi.string().required(),
  pageTitle: Joi.string().required(),
  content: Joi.string().required(),
  isPublished: Joi.boolean().default(true),
});
