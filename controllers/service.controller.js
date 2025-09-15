const { Service } = require("../models");
const { handleError, handleSuccess } = require("../helpers/responseHandler");
const { createServiceValidationSchema, updateServiceValidationSchema } = require("../validation/service.joi");

const addService = async (req, res) => {
    try {
        const { error, value } = createServiceValidationSchema.validate(req.body, { abortEarly: false });
        if (error) {
            return handleError(res, 400, error.details.map(d => d.message).join(", "));
        }

        const service = await Service.create(value);
        return handleSuccess(res, 201, "Service successfully added", service);
    } catch (err) {
        return handleError(res, 500, "Error adding service", err.message);
    }
};

const getAllServices = async (req, res) => {
    try {
        const services = await Service.findAll();
        return handleSuccess(res, 200, "Services retrieved successfully", services);
    } catch (err) {
        return handleError(res, 500, "Error retrieving services", err.message);
    }
};

const getServiceById = async (req, res) => {
    try {
        const { id } = req.params;
        const service = await Service.findByPk(id);

        if (!service) {
            return handleError(res, 404, "Service not found");
        }

        return handleSuccess(res, 200, "Service retrieved successfully", service);
    } catch (err) {
        return handleError(res, 500, "Error retrieving service", err.message);
    }
};

const updateService = async (req, res) => {
    try {
        const { id } = req.params;
        const service = await Service.findByPk(id);

        if (!service) {
            return handleError(res, 404, "Service not found");
        }

        const { error, value } = updateServiceValidationSchema.validate(req.body, { abortEarly: false });
        if (error) {
            return handleError(res, 400, error.details.map(d => d.message).join(", "));
        }

        await service.update(value);
        return handleSuccess(res, 200, "Service updated successfully", service);
    } catch (err) {
        return handleError(res, 500, "Error updating service", err.message);
    }
};

const deleteService = async (req, res) => {
    try {
        const { id } = req.params;
        const service = await Service.findByPk(id);

        if (!service) {
            return handleError(res, 404, "Service not found");
        }

        await service.destroy();
        return handleSuccess(res, 200, "Service deleted successfully", { deleted: service.name });
    } catch (err) {
        return handleError(res, 500, "Error deleting service", err.message);
    }
};

module.exports = {
    addService,
    getAllServices,
    getServiceById,
    updateService,
    deleteService
};
