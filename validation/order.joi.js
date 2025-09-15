const Joi = require("joi");

const createOrderValidationSchema = Joi.object({
    service_id: Joi.number().integer().required().messages({
        "any.required": "Service ID is required",
        "number.base": "Service ID must be a number",
        "number.integer": "Service ID must be an integer"
    }),
    user_id: Joi.number().integer().required().messages({
        "any.required": "User ID is required",
        "number.base": "User ID must be a number",
        "number.integer": "User ID must be an integer"
    }),
    courier_id: Joi.number().integer().allow(null).messages({
        "number.base": "Courier ID must be a number",
        "number.integer": "Courier ID must be an integer"
    }),
    pickup_address: Joi.string().max(255).required().messages({
        "any.required": "Pickup address is required",
        "string.max": "Pickup address must be at most 255 characters"
    }),
    pickup_location: Joi.string().max(50).allow(null, "").messages({
        "string.max": "Pickup location must be at most 50 characters"
    }),
    delivery_address: Joi.string().max(255).required().messages({
        "any.required": "Delivery address is required",
        "string.max": "Delivery address must be at most 255 characters"
    }),
    delivery_location: Joi.string().max(50).allow(null, "").messages({
        "string.max": "Delivery location must be at most 50 characters"
    }),
    price: Joi.number().precision(2).min(0).required().messages({
        "any.required": "Price is required",
        "number.base": "Price must be a number",
        "number.min": "Price must be at least 0"
    }),
    paid_amount: Joi.number().precision(2).min(0).allow(null).messages({
        "number.base": "Paid amount must be a number",
        "number.min": "Paid amount must be at least 0"
    }),
    remaining_amount: Joi.number().precision(2).min(0).allow(null).messages({
        "number.base": "Remaining amount must be a number",
        "number.min": "Remaining amount must be at least 0"
    }),
    status: Joi.string().valid("pending", "in_progress", "delivered", "cancelled").default("pending").messages({
        "any.only": "Status must be one of 'pending', 'in_progress', 'delivered', 'cancelled'"
    }),
    delivered_at: Joi.date().allow(null).messages({
        "date.base": "Delivered at must be a valid date"
    })
});

const updateOrderValidationSchema = Joi.object({
    service_id: Joi.number().integer().messages({
        "number.base": "Service ID must be a number",
        "number.integer": "Service ID must be an integer"
    }),
    user_id: Joi.number().integer().messages({
        "number.base": "User ID must be a number",
        "number.integer": "User ID must be an integer"
    }),
    courier_id: Joi.number().integer().allow(null).messages({
        "number.base": "Courier ID must be a number",
        "number.integer": "Courier ID must be an integer"
    }),
    pickup_address: Joi.string().max(255).messages({
        "string.max": "Pickup address must be at most 255 characters"
    }),
    pickup_location: Joi.string().max(50).allow(null, "").messages({
        "string.max": "Pickup location must be at most 50 characters"
    }),
    delivery_address: Joi.string().max(255).messages({
        "string.max": "Delivery address must be at most 255 characters"
    }),
    delivery_location: Joi.string().max(50).allow(null, "").messages({
        "string.max": "Delivery location must be at most 50 characters"
    }),
    price: Joi.number().precision(2).min(0).messages({
        "number.base": "Price must be a number",
        "number.min": "Price must be at least 0"
    }),
    paid_amount: Joi.number().precision(2).min(0).allow(null).messages({
        "number.base": "Paid amount must be a number",
        "number.min": "Paid amount must be at least 0"
    }),
    remaining_amount: Joi.number().precision(2).min(0).allow(null).messages({
        "number.base": "Remaining amount must be a number",
        "number.min": "Remaining amount must be at least 0"
    }),
    status: Joi.string().valid("pending", "in_progress", "delivered", "cancelled").messages({
        "any.only": "Status must be one of 'pending', 'in_progress', 'delivered', 'cancelled'"
    }),
    delivered_at: Joi.date().allow(null).messages({
        "date.base": "Delivered at must be a valid date"
    })
}).min(1); 

module.exports = { createOrderValidationSchema, updateOrderValidationSchema };
