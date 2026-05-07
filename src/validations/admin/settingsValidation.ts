import Joi from "joi";

export const siteSettingsSchema = Joi.object({
  businessName: Joi.string().required(),
  businessDescription: Joi.string().allow("", null),
  email: Joi.string().email().required(),
  phone: Joi.string().required(),
  alternatePhone: Joi.string().allow("", null),
  address: Joi.string().required(),
  city: Joi.string().allow("", null),
  country: Joi.string().allow("", null),
  zipCode: Joi.string().allow("", null),
  socialLinks: Joi.array().items(
    Joi.object({
      platform: Joi.string().valid("facebook", "instagram", "twitter", "linkedin", "youtube"),
      url: Joi.string().uri().required(),
    })
  ).optional(),
  supportEmail: Joi.string().email().allow("", null),
  supportPhone: Joi.string().allow("", null),
  supportHours: Joi.string().allow("", null),
  businessHours: Joi.array().items(
    Joi.object({
      day: Joi.string().required(),
      openTime: Joi.string().required(),
      closeTime: Joi.string().required(),
      isClosed: Joi.boolean().default(false),
    })
  ).optional(),
  logoUrl: Joi.string().uri().allow("", null),
  faviconUrl: Joi.string().uri().allow("", null),
});

export const adminUserCreateSchema = Joi.object({
  firstName: Joi.string().required(),
  lastName: Joi.string().required(),
  email: Joi.string().email().required(),
  phone: Joi.string().optional(),
  password: Joi.string().min(8).required(),
  role: Joi.string().valid("superadmin", "admin", "content_manager", "seo_manager").required(),
  permissions: Joi.array().items(Joi.string()).optional(),
  isActive: Joi.boolean().default(true),
});

export const adminUserUpdateSchema = adminUserCreateSchema.fork(
  ["firstName", "lastName", "email", "password", "role"],
  (s) => s.optional()
);
