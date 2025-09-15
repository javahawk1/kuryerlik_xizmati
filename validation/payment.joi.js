const Joi = require("joi");

const createPaymentValidationSchema = Joi.object({
    order_id: Joi.number().integer().required().messages({
        "any.required": "Order ID is required",
        "number.base": "Order ID must be a number",
        "number.integer": "Order ID must be an integer"
    }),
    user_id: Joi.number().integer().required().messages({
        "any.required": "User ID is required",
        "number.base": "User ID must be a number",
        "number.integer": "User ID must be an integer"
    }),
    amount: Joi.number().precision(2).min(0).required().messages({
        "any.required": "Amount is required",
        "number.base": "Amount must be a number",
        "number.min": "Amount must be at least 0"
    }),
    method: Joi.string().valid("cash", "card", "click", "payme", "uzum").required().messages({
        "any.required": "Payment method is required",
        "any.only": "Method must be one of 'cash', 'card', 'click', 'payme', 'uzum'"
    }),
    status: Joi.string().valid("pending", "paid", "failed").default("pending").messages({
        "any.only": "Status must be one of 'pending', 'paid', 'failed'"
    })
});

const updatePaymentValidationSchema = Joi.object({
    order_id: Joi.number().integer().messages({
        "number.base": "Order ID must be a number",
        "number.integer": "Order ID must be an integer"
    }),
    user_id: Joi.number().integer().messages({
        "number.base": "User ID must be a number",
        "number.integer": "User ID must be an integer"
    }),
    amount: Joi.number().precision(2).min(0).messages({
        "number.base": "Amount must be a number",
        "number.min": "Amount must be at least 0"
    }),
    method: Joi.string().valid("cash", "card", "click", "payme", "uzum").messages({
        "any.only": "Method must be one of 'cash', 'card', 'click', 'payme', 'uzum'"
    }),
    status: Joi.string().valid("pending", "paid", "failed").messages({
        "any.only": "Status must be one of 'pending', 'paid', 'failed'"
    })
}).min(1)

module.exports = { createPaymentValidationSchema, updatePaymentValidationSchema };
