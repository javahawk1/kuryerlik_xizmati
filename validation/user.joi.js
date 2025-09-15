const Joi = require("joi");

const createUserValidationSchema = Joi.object({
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

    phone_number: Joi.string()
        .pattern(/^\+?[0-9]{9,15}$/)
        .required()
        .messages({
            "string.empty": "Phone number is required",
            "string.pattern.base": "Phone number must contain only digits and may start with '+' (9–15 digits)"
        }),

    email: Joi.string()
        .email()
        .required()
        .messages({
            "string.empty": "Email is required",
            "string.email": "Invalid email format"
        }),

    password: Joi.string()
        .min(6)
        .required()
        .messages({
            "string.empty": "Password is required",
            "string.min": "Password must be at least 6 characters long"
        }),

    status: Joi.string()
        .valid("active", "inactive", "blocked")
        .default("inactive")
        .messages({
            "any.only": "Status must be one of: active, inactive, blocked"
        }),

    address: Joi.string()
        .min(5)
        .max(255)
        .allow(null, "")
        .messages({
            "string.min": "Address must be at least 5 characters long",
            "string.max": "Address must be less than or equal to 255 characters"
        }),

    location: Joi.string()
        .pattern(/^[-+]?[0-9]{1,2}\.\d+,\s*[-+]?[0-9]{1,3}\.\d+$/)
        .allow(null, "")
        .messages({
            "string.pattern.base": "Location must be in 'lat,lng' format (e.g. '41.311081,69.240562')"
        })
});

const updateUserValidationSchema = Joi.object({
    first_name: Joi.string().min(2).max(50),
    last_name: Joi.string().min(2).max(50),
    phone_number: Joi.string().pattern(/^\+?[0-9]{9,15}$/),
    email: Joi.string().email(),
    password: Joi.string().min(6),
    status: Joi.string().valid("active", "inactive", "blocked"),
    address: Joi.string().min(5).max(255).allow(null, ""),
    location: Joi.string().pattern(/^[-+]?[0-9]{1,2}\.\d+,\s*[-+]?[0-9]{1,3}\.\d+$/).allow(null, "")
}).min(1)

module.exports = {
    createUserValidationSchema,
    updateUserValidationSchema
};
