const Joi = require("joi");

const ENUM_ROLES = ["admin", "super_admin", "manager", "support", "creator"];
const ENUM_STATUS = ["active", "inactive", "blocked"];

const adminValidationSchema = Joi.object({
    name: Joi.string()
        .min(3)
        .max(100)
        .required()
        .messages({
            "string.base": "Name must be a string",
            "string.empty": "Name is required",
            "string.min": "Name must be at least 3 characters long",
            "string.max": "Name must be less than 100 characters",
            "any.required": "Name is required"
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
        .max(50)
        .required()
        .messages({
            "string.min": "Password must be at least 6 characters",
            "string.max": "Password must be less than 50 characters",
            "any.required": "Password is required"
        }),

    role: Joi.string()
        .valid(...ENUM_ROLES)
        .default("admin")
        .messages({
            "any.only": `Role must be one of: ${ENUM_ROLES.join(", ")}`
        }),

    status: Joi.string()
        .valid(...ENUM_STATUS)
        .default("active")
        .messages({
            "any.only": `Status must be one of: ${ENUM_STATUS.join(", ")}`
        })
});

const updateAdminValidationSchema = adminValidationSchema.fork(
    ["name", "email", "password", "role", "status"],
    field => field.optional()
);

module.exports = {
    adminValidationSchema,
    updateAdminValidationSchema
};
