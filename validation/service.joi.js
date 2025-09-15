const Joi = require("joi");

const createServiceValidationSchema = Joi.object({
    name: Joi.string()
        .valid("standard", "express", "night_delivery")
        .required()
        .messages({
            "any.required": "Name is required",
            "any.only": "Name must be one of 'standard', 'express', 'night_delivery'"
        }),

    description: Joi.string()
        .max(255)
        .allow(null, "")
        .messages({
            "string.max": "Description must be at most 255 characters"
        }),

    base_price: Joi.number()
        .precision(2)
        .min(0)
        .required()
        .messages({
            "any.required": "Base price is required",
            "number.base": "Base price must be a number",
            "number.min": "Base price must be at least 0"
        }),

    price_per_km: Joi.number()
        .precision(2)
        .min(0)
        .required()
        .messages({
            "any.required": "Price per km is required",
            "number.base": "Price per km must be a number",
            "number.min": "Price per km must be at least 0"
        }),

    estimated_time: Joi.string()
        .max(50)
        .allow(null, "")
        .messages({
            "string.max": "Estimated time must be at most 50 characters"
        }),

    status: Joi.string()
        .valid("active", "inactive")
        .default("active")
        .messages({
            "any.only": "Status must be either 'active' or 'inactive'"
        })
});

const updateServiceValidationSchema = Joi.object({
    name: Joi.string()
        .valid("standard", "express", "night_delivery")
        .messages({
            "any.only": "Name must be one of 'standard', 'express', 'night_delivery'"
        }),

    description: Joi.string()
        .max(255)
        .allow(null, "")
        .messages({
            "string.max": "Description must be at most 255 characters"
        }),

    base_price: Joi.number()
        .precision(2)
        .min(0)
        .messages({
            "number.base": "Base price must be a number",
            "number.min": "Base price must be at least 0"
        }),

    price_per_km: Joi.number()
        .precision(2)
        .min(0)
        .messages({
            "number.base": "Price per km must be a number",
            "number.min": "Price per km must be at least 0"
        }),

    estimated_time: Joi.string()
        .max(50)
        .allow(null, "")
        .messages({
            "string.max": "Estimated time must be at most 50 characters"
        }),

    status: Joi.string()
        .valid("active", "inactive")
        .messages({
            "any.only": "Status must be either 'active' or 'inactive'"
        })
}).min(1)

module.exports = {
    createServiceValidationSchema,
    updateServiceValidationSchema
};
