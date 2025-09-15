const Joi = require("joi");

const ENUM_STATUS = ["active", "inactive", "pending", "closed", "suspended"];

const branchValidationSchema = Joi.object({
  name: Joi.string()
    .min(3)
    .max(100)
    .required()
    .messages({
      "string.base": `"name" should be a type of 'text'`,
      "string.empty": `"name" cannot be empty`,
      "any.required": `"name" is required`,
      "string.min": `"name" should have at least 3 characters`,
      "string.max": `"name" should have at most 100 characters`,
    }),
  
  address: Joi.string()
    .min(5)
    .max(255)
    .required()
    .messages({
      "string.base": `"address" should be a type of 'text'`,
      "string.empty": `"address" cannot be empty`,
      "any.required": `"address" is required`,
      "string.min": `"address" should have at least 5 characters`,
      "string.max": `"address" should have at most 255 characters`,
    }),
  
  location: Joi.string()
    .min(3)
    .max(100)
    .required()
    .messages({
      "string.base": `"location" should be a type of 'text'`,
      "string.empty": `"location" cannot be empty`,
      "any.required": `"location" is required`,
      "string.min": `"location" should have at least 3 characters`,
      "string.max": `"location" should have at most 100 characters`,
    }),
  
  phone_number: Joi.string()
    .pattern(/^[\d+]+$/)
    .min(7)
    .max(15)
    .required()
    .messages({
      "string.base": `"phone_number" should be a type of 'text'`,
      "string.empty": `"phone_number" cannot be empty`,
      "any.required": `"phone_number" is required`,
      "string.pattern.base": `"phone_number" must contain only numbers and optional +`,
      "string.min": `"phone_number" should have at least 7 digits`,
      "string.max": `"phone_number" should have at most 15 digits`,
    }),
  
  status: Joi.string()
    .valid(...ENUM_STATUS)
    .required()
    .messages({
      "any.only": `"status" must be one of [${ENUM_STATUS.join(", ")}]`,
      "any.required": `"status" is required`,
    }),
});

module.exports = branchValidationSchema;
