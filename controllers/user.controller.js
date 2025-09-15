const { User } = require("../models");
const { handleError, handleSuccess } = require("../helpers/responseHandler");
const bcrypt = require("bcrypt");
const { createUserValidationSchema, updateUserValidationSchema } = require("../validation/user.joi");

const addUser = async (req, res) => {
    try {
        const { error, value } = createUserValidationSchema.validate(req.body, { abortEarly: false });
        if (error) {
            return handleError(res, 400, error.details.map(d => d.message).join(", "));
        }

        const { first_name, last_name, phone_number, email, password, status, address, location } = value;

        const existingUser = await User.findOne({ where: { email } });
        if (existingUser) {
            return handleError(res, 400, `Email '${email}' already exists`);
        }

        const existingPhoneNumber = await User.findOne({ where: { phone_number } })
        if (existingPhoneNumber) {
            return handleError(res, 400, `Phone_number: '${phone_number}' is already exists`)
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            first_name,
            last_name,
            phone_number,
            email,
            password: hashedPassword,
            status,
            address,
            location
        });

        return handleSuccess(res, 201, "User successfully added", user);
    } catch (err) {
        return handleError(res, 500, "Error adding user", err.message);
    }
};

const getAllUsers = async (req, res) => {
    try {
        const users = await User.findAll({
            attributes: { exclude: ["password"] }
        });
        return handleSuccess(res, 200, "Users retrieved successfully", users);
    } catch (err) {
        return handleError(res, 500, "Error retrieving users", err.message);
    }
};

const getUserById = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await User.findByPk(id, {
            attributes: { exclude: ["password"] }
        });

        if (!user) {
            return handleError(res, 404, "User not found");
        }

        return handleSuccess(res, 200, "User retrieved successfully", user);
    } catch (err) {
        return handleError(res, 500, "Error retrieving user", err.message);
    }
};

const updateUser = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await User.findByPk(id);

        if (!user) {
            return handleError(res, 404, "User not found");
        }

        const { error, value } = updateUserValidationSchema.validate(req.body, { abortEarly: false });
        if (error) {
            return handleError(res, 400, error.details.map(d => d.message).join(", "));
        }

        const { email, password } = value;

        if (email && email !== user.email) {
            const isEmailExists = await User.findOne({ where: { email } });
            if (isEmailExists) {
                return handleError(res, 400, `This email: ${email} already exists`);
            }
        }

        if (password) {
            value.password = await bcrypt.hash(password, 10);
        }

        await user.update(value);
        return handleSuccess(res, 200, "User updated successfully", {   user });
    } catch (err) {
        return handleError(res, 500, "Error updating user", err.message);
    }
};

const deleteUser = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await User.findByPk(id);

        if (!user) {
            return handleError(res, 404, "User not found");
        }

        await user.destroy();
        return handleSuccess(res, 200, "User deleted successfully", { deleted: user.email });
    } catch (err) {
        return handleError(res, 500, "Error deleting user", err.message);
    }
};

module.exports = {
    addUser,
    getAllUsers,
    getUserById,
    updateUser,
    deleteUser
};