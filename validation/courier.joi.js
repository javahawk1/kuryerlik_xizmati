const Joi = require("joi");

const courierValidationSchema = Joi.object({
    first_name: Joi.string()
        .min(2)
        .max(50)
        .required()
        .messages({
            "string.empty": "First name is required",
            "string.min": "First name must be at least 2 characters",
            "string.max": "First name must be less than or equal to 50 characters"
        }),

    last_name: Joi.string()
        .min(2)
        .max(50)
        .required()
        .messages({
            "string.empty": "Last name is required",
            "string.min": "Last name must be at least 2 characters",
            "string.max": "Last name must be less than or equal to 50 characters"
        }),

    branch_id: Joi.number()
        .integer()
        .required()
        .messages({
            "number.base": "Branch ID must be a number",
            "any.required": "Branch ID is required"
        }),

    phone_number: Joi.string()
        .pattern(/^[0-9]{9,15}$/)
        .required()
        .messages({
            "string.pattern.base": "Phone number must contain only digits and be 9–15 characters long",
            "any.required": "Phone number is required"
        }),

    email: Joi.string()
        .email()
        .required()
        .messages({
            "string.email": "Invalid email format",
            "any.required": "Email is required"
        }),

    password: Joi.string()
        .min(6)
        .required()
        .messages({
            "string.min": "Password must be at least 6 characters long",
            "any.required": "Password is required"
        }),

    vehicle_type: Joi.string()
        .valid("bicycle", "scooter", "motorbike", "car")
        .required()
        .messages({
            "any.only": "Vehicle type must be one of: bicycle, scooter, motorbike, car",
            "any.required": "Vehicle type is required"
        }),

    status: Joi.string()
        .valid("active", "inactive", "on_delivery")
        .default("inactive")
        .messages({
            "any.only": "Status must be one of: active, inactive, on_delivery"
        }),

    rating: Joi.number()
        .precision(2)
        .min(0)
        .max(9.99)
        .default(0.00)
        .messages({
            "number.base": "Rating must be a number",
            "number.min": "Rating cannot be less than 0",
            "number.max": "Rating cannot be more than 9.99"
        }),

    address: Joi.string()
        .min(5)
        .max(255)
        .required()
        .messages({
            "string.empty": "Address is required",
            "string.min": "Address must be at least 5 characters long",
            "string.max": "Address must be less than or equal to 255 characters"
        }),

    location: Joi.string()
        .pattern(/^[-+]?[0-9]{1,2}\.\d+,\s*[-+]?[0-9]{1,3}\.\d+$/) 
        .messages({
            "string.pattern.base": "Location must be in 'lat,lng' format (e.g. '41.311081,69.240562')"
        })
});

const updateCourierValidationSchema = Joi.object({
    first_name: Joi.string().min(2).max(50),
    last_name: Joi.string().min(2).max(50),
    branch_id: Joi.number().integer(),
    phone_number: Joi.string().pattern(/^[0-9]{9,15}$/),
    email: Joi.string().email(),
    password: Joi.string().min(6),
    vehicle_type: Joi.string().valid("bicycle", "scooter", "motorbike", "car"),
    status: Joi.string().valid("active", "inactive", "on_delivery"),
    rating: Joi.number().precision(2).min(0).max(9.99),
    address: Joi.string().min(5).max(255),
    location: Joi.string().pattern(/^[-+]?[0-9]{1,2}\.\d+,\s*[-+]?[0-9]{1,3}\.\d+$/)
}).min(1);

module.exports = { courierValidationSchema, updateCourierValidationSchema };
