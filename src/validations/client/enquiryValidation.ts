import Joi from "joi";

export const createEnquirySchema = Joi.object({
  firstName: Joi.string().min(2).max(50).required(),
  lastName: Joi.string().min(2).max(50).required(),
  email: Joi.string().email().required(),
  phone: Joi.string().min(6).max(25).required(),
  address: Joi.string().max(200).allow("", null),
  message: Joi.string().min(10).max(2000).required(),
  productId: Joi.string().hex().length(24).optional(),
});
