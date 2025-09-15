const { Order, Service, User, Courier } = require("../models");
const { handleError, handleSuccess } = require("../helpers/responseHandler");
const { createOrderValidationSchema, updateOrderValidationSchema } = require("../validation/order.joi");

const addOrder = async (req, res) => {
    try {
        const { error, value } = createOrderValidationSchema.validate(req.body, { abortEarly: false });
        if (error) {
            return handleError(res, 400, error.details.map(d => d.message).join(", "));
        }

        const { service_id, user_id, courier_id } = value

        const isServiceExists = await Service.findByPk(service_id)
        const isUserExists = await User.findByPk(user_id)
        const isCourierExists = await Courier.findByPk(courier_id)

        if (!isServiceExists) {
            return handleError(res, 400, `Service with id: '${service_id}' not found`);
        }

        if (!isUserExists) {
            return handleError(res, 400, `User with id: '${user_id}' not found`);
        }

        if (!isCourierExists) {
            return handleError(res, 400, `Courier with id: '${courier_id}' not found`);
        }

        const order = await Order.create(value);
        return handleSuccess(res, 201, "Order successfully added", order);
    } catch (err) {
        return handleError(res, 500, "Error adding order", err.message);
    }
};

const getAllOrders = async (req, res) => {
    try {
        const orders = await Order.findAll();
        return handleSuccess(res, 200, "Orders retrieved successfully", orders);
    } catch (err) {
        return handleError(res, 500, "Error retrieving orders", err.message);
    }
};

const getOrderById = async (req, res) => {
    try {
        const { id } = req.params;
        const order = await Order.findByPk(id);

        if (!order) {
            return handleError(res, 404, "Order not found");
        }

        return handleSuccess(res, 200, "Order retrieved successfully", order);
    } catch (err) {
        return handleError(res, 500, "Error retrieving order", err.message);
    }
};

const updateOrder = async (req, res) => {
    try {
        const { id } = req.params;
        const order = await Order.findByPk(id);

        if (!order) {
            return handleError(res, 404, "Order not found");
        }

        const updateSchema = updateOrderValidationSchema;

        const { error, value } = updateSchema.validate(req.body, { abortEarly: false });
        if (error) {
            return handleError(res, 400, error.details.map(d => d.message).join(", "));
        }

        const { service_id, user_id, courier_id } = value

        const isServiceExists = await Service.findByPk(service_id)
        const isUserExists = await User.findByPk(user_id)
        const isCourierExists = await Courier.findByPk(courier_id)

        if (!isServiceExists) {
            return handleError(res, 400, `Service with id: '${service_id}' not found`);
        }

        if (!isUserExists) {
            return handleError(res, 400, `User with id: '${user_id}' not found`);
        }

        if (!isCourierExists) {
            return handleError(res, 400, `Courier with id: '${courier_id}' not found`);
        }

        await order.update(value);
        return handleSuccess(res, 200, "Order updated successfully", order);
    } catch (err) {
        return handleError(res, 500, "Error updating order", err.message);
    }
};

const deleteOrder = async (req, res) => {
    try {
        const { id } = req.params;
        const order = await Order.findByPk(id);

        if (!order) {
            return handleError(res, 404, "Order not found");
        }

        await order.destroy();
        return handleSuccess(res, 200, "Order deleted successfully", { deleted: order.id });
    } catch (err) {
        return handleError(res, 500, "Error deleting order", err.message);
    }
};

module.exports = {
    addOrder,
    getAllOrders,
    getOrderById,
    updateOrder,
    deleteOrder
};
