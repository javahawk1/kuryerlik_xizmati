const { Payment, User, Order } = require("../models");
const { handleError, handleSuccess } = require("../helpers/responseHandler");
const { createPaymentValidationSchema, updatePaymentValidationSchema } = require("../validation/payment.joi");

const addPayment = async (req, res) => {
    try {
        const { error, value } = createPaymentValidationSchema.validate(req.body);
        if (error) {
            return handleError(res, 400, error.details.map(d => d.message).join(", "));
        }

        const { order_id, user_id } = value

        const isOrderExists = await Order.findByPk(order_id)

        if (!isOrderExists) {
            return handleError(res, 400, `Order with id: '${order_id}' not found`)
        }

        const isUserExists = await User.findByPk(user_id)

        if (!isUserExists) {
            return handleError(res, 400, `User with id: '${user_id}' not found`)
        }


        const payment = await Payment.create(value);
        return handleSuccess(res, 201, "Payment successfully added", payment);
    } catch (err) {
        return handleError(res, 500, "Error adding payment", err.message);
    }
};

const getAllPayments = async (req, res) => {
    try {
        const payments = await Payment.findAll();
        return handleSuccess(res, 200, "Payments retrieved successfully", payments);
    } catch (err) {
        return handleError(res, 500, "Error retrieving payments", err.message);
    }
};

const getPaymentById = async (req, res) => {
    try {
        const { id } = req.params;
        const payment = await Payment.findByPk(id);

        if (!payment) {
            return handleError(res, 404, "Payment not found");
        }

        return handleSuccess(res, 200, "Payment retrieved successfully", payment);
    } catch (err) {
        return handleError(res, 500, "Error retrieving payment", err.message);
    }
};

const updatePayment = async (req, res) => {
    try {
        const { id } = req.params;
        const payment = await Payment.findByPk(id);

        if (!payment) {
            return handleError(res, 404, "Payment not found");
        }

        const { error, value } = updatePaymentValidationSchema.validate(req.body, { abortEarly: false });
        if (error) {
            return handleError(res, 400, error.details.map(d => d.message).join(", "));
        }

        const { order_id, user_id } = value

        const isOrderExists = await Order.findByPk(order_id)

        if (!isOrderExists) {
            return handleError(res, 400, `Order with id: '${order_id}' not found`)
        }

        const isUserExists = await User.findByPk(user_id)

        if (!isUserExists) {
            return handleError(res, 400, `User with id: '${user_id}' not found`)
        }

        await payment.update(value);
        return handleSuccess(res, 200, "Payment updated successfully", payment);
    } catch (err) {
        return handleError(res, 500, "Error updating payment", err.message);
    }
};

const deletePayment = async (req, res) => {
    try {
        const { id } = req.params;
        const payment = await Payment.findByPk(id);

        if (!payment) {
            return handleError(res, 404, "Payment not found");
        }

        await payment.destroy();
        return handleSuccess(res, 200, "Payment deleted successfully", { deleted: payment.id });
    } catch (err) {
        return handleError(res, 500, "Error deleting payment", err.message);
    }
};

module.exports = {
    addPayment,
    getAllPayments,
    getPaymentById,
    updatePayment,
    deletePayment
};
