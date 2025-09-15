const Joi = require("joi");

const createOrderItemValidationSchema = Joi.object({
    order_id: Joi.number().integer().required().messages({
        "any.required": "Order ID is required",
        "number.base": "Order ID must be a number",
        "number.integer": "Order ID must be an integer"
    }),
    item_name: Joi.string().max(255).required().messages({
        "any.required": "Item name is required",
        "string.base": "Item name must be a string",
        "string.max": "Item name must be at most 255 characters"
    }),
    quantity: Joi.number().integer().min(1).default(1).messages({
        "number.base": "Quantity must be a number",
        "number.integer": "Quantity must be an integer",
        "number.min": "Quantity must be at least 1"
    }),
    weight: Joi.number().precision(2).min(0).allow(null).messages({
        "number.base": "Weight must be a number",
        "number.min": "Weight must be at least 0"
    }),
    price: Joi.number().precision(2).min(0).required().messages({
        "any.required": "Price is required",
        "number.base": "Price must be a number",
        "number.min": "Price must be at least 0"
    }),
    note: Joi.string().max(255).allow(null, "").messages({
        "string.base": "Note must be a string",
        "string.max": "Note must be at most 255 characters"
    })
});

const updateOrderItemValidationSchema = Joi.object({
    order_id: Joi.number().integer().messages({
        "number.base": "Order ID must be a number",
        "number.integer": "Order ID must be an integer"
    }),
    item_name: Joi.string().max(255).messages({
        "string.base": "Item name must be a string",
        "string.max": "Item name must be at most 255 characters"
    }),
    quantity: Joi.number().integer().min(1).messages({
        "number.base": "Quantity must be a number",
        "number.integer": "Quantity must be an integer",
        "number.min": "Quantity must be at least 1"
    }),
    weight: Joi.number().precision(2).min(0).allow(null).messages({
        "number.base": "Weight must be a number",
        "number.min": "Weight must be at least 0"
    }),
    price: Joi.number().precision(2).min(0).messages({
        "number.base": "Price must be a number",
        "number.min": "Price must be at least 0"
    }),
    note: Joi.string().max(255).allow(null, "").messages({
        "string.base": "Note must be a string",
        "string.max": "Note must be at most 255 characters"
    })
}).min(1);

module.exports = { createOrderItemValidationSchema, updateOrderItemValidationSchema };
