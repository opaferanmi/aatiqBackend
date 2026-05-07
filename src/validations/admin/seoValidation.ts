import Joi from "joi";

export const globalSEOSchema = Joi.object({
  siteTitle: Joi.string().required(),
  siteDescription: Joi.string().required(),
  siteKeywords: Joi.array().items(Joi.string()).optional(),
  siteAuthor: Joi.string().optional(),
  siteLanguage: Joi.string().default("en"),
  baseUrl: Joi.string().uri().required(),
  canonicalUrl: Joi.string().uri().optional(),
  ogImage: Joi.string().uri().optional(),
  ogTitle: Joi.string().optional(),
  ogDescription: Joi.string().optional(),
  twitterHandle: Joi.string().optional(),
  enableSitemap: Joi.boolean().default(true),
  enableRobotsTxt: Joi.boolean().default(true),
  indexingEnabled: Joi.boolean().default(true),
  googleAnalyticsId: Joi.string().optional(),
  googleSearchConsoleId: Joi.string().optional(),
});

export const pageSEOSchema = Joi.object({
  entityType: Joi.string().valid("page", "product", "category", "subcategory").required(),
  entityId: Joi.string().hex().length(24).optional(),
  pageSlug: Joi.string().required(),
  metaTitle: Joi.string().required(),
  metaDescription: Joi.string().required(),
  metaKeywords: Joi.array().items(Joi.string()).optional(),
  metaRobots: Joi.string().optional(),
  ogTitle: Joi.string().optional(),
  ogDescription: Joi.string().optional(),
  ogImage: Joi.string().uri().optional(),
  ogUrl: Joi.string().uri().optional(),
  ogType: Joi.string().optional(),
  twitterCard: Joi.string().optional(),
  twitterTitle: Joi.string().optional(),
  twitterDescription: Joi.string().optional(),
  twitterImage: Joi.string().uri().optional(),
  canonicalUrl: Joi.string().uri().optional(),
  structuredData: Joi.any().optional(),
  internalLinks: Joi.array().items(
    Joi.object({
      url: Joi.string().required(),
      anchorText: Joi.string().required(),
      rel: Joi.string().valid("follow", "nofollow").optional(),
    })
  ).optional(),
  h1: Joi.string().optional(),
  h2s: Joi.array().items(Joi.string()).optional(),
});

export const redirectSchema = Joi.object({
  fromUrl: Joi.string().required(),
  toUrl: Joi.string().required(),
  type: Joi.string().valid("301", "302").default("301"),
  isActive: Joi.boolean().default(true),
});
