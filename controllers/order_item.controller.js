const { OrderItem, Order } = require("../models");
const { handleError, handleSuccess } = require("../helpers/responseHandler");
const { createOrderItemValidationSchema, updateOrderItemValidationSchema } = require("../validation/order_item.joi");

const addOrderItem = async (req, res) => {
    try {
        const { error, value } = createOrderItemValidationSchema.validate(req.body, { abortEarly: false });
        if (error) {
            return handleError(res, 400, error.details.map(d => d.message).join(", "));
        }

        const { order_id } = value
        const isOrderExists = await Order.findByPk(order_id)

        if (!isOrderExists) {
            return handleError(res, 400, `Order with id: '${order_id}' not found`)
        }

        const orderItem = await OrderItem.create(value);
        return handleSuccess(res, 201, "Order item successfully added", orderItem);
    } catch (err) {
        return handleError(res, 500, "Error adding order item", err.message);
    }
};

const getAllOrderItems = async (req, res) => {
    try {
        const orderItems = await OrderItem.findAll();
        return handleSuccess(res, 200, "Order items retrieved successfully", orderItems);
    } catch (err) {
        return handleError(res, 500, "Error retrieving order items", err.message);
    }
};

const getOrderItemById = async (req, res) => {
    try {
        const { id } = req.params;
        const orderItem = await OrderItem.findByPk(id);

        if (!orderItem) {
            return handleError(res, 404, "Order item not found");
        }

        return handleSuccess(res, 200, "Order item retrieved successfully", orderItem);
    } catch (err) {
        return handleError(res, 500, "Error retrieving order item", err.message);
    }
};

const updateOrderItem = async (req, res) => {
    try {
        const { id } = req.params;
        const orderItem = await OrderItem.findByPk(id);

        if (!orderItem) {
            return handleError(res, 404, "Order item not found");
        }

        const { error, value } = updateOrderItemValidationSchema.validate(req.body, { abortEarly: false });
        if (error) {
            return handleError(res, 400, error.details.map(d => d.message).join(", "));
        }

        const { order_id } = value

        const isOrderExists = await Order.findByPk(order_id)

        if (!isOrderExists) {
            return handleError(res, 400, `Order with id: '${order_id}' not found`)
        }

        await orderItem.update(value);
        return handleSuccess(res, 200, "Order item updated successfully", orderItem);
    } catch (err) {
        return handleError(res, 500, "Error updating order item", err.message);
    }
};

const deleteOrderItem = async (req, res) => {
    try {
        const { id } = req.params;
        const orderItem = await OrderItem.findByPk(id);

        if (!orderItem) {
            return handleError(res, 404, "Order item not found");
        }

        await orderItem.destroy();
        return handleSuccess(res, 200, "Order item deleted successfully", { deleted: orderItem.id });
    } catch (err) {
        return handleError(res, 500, "Error deleting order item", err.message);
    }
};

module.exports = {
    addOrderItem,
    getAllOrderItems,
    getOrderItemById,
    updateOrderItem,
    deleteOrderItem
};
