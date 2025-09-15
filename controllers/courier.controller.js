const { Courier, Branch } = require("../models");
const { handleError, handleSuccess } = require("../helpers/responseHandler");
const bcrypt = require("bcrypt");
const { courierValidationSchema, updateCourierValidationSchema } = require("../validation/courier.joi");

const addCourier = async (req, res) => {
  try {
    const { error, value } = courierValidationSchema.validate(req.body, { abortEarly: false });
    if (error) {
      return handleError(res, 400, error.details.map(d => d.message).join(", "));
    }

    const { first_name, last_name, branch_id, phone_number, email, password, vehicle_type, status, rating, address, location } = value;

    const isBranchExists = await Branch.findByPk(branch_id)
    if (!isBranchExists) {
        return handleError(res, 400, `Branch with id: '${branch_id}' not found`)
    }

    const existingCourier = await Courier.findOne({ where: { email } });
    if (existingCourier) {
      return handleError(res, 400, `Email '${email}' already exists`);
    }

    const existingPhone = await Courier.findOne({ where: { phone_number } });
    if (existingPhone) {
      return handleError(res, 400, `Phone number '${phone_number}' already exists`);
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const courier = await Courier.create({
      first_name,
      last_name,
      branch_id,
      phone_number,
      email,
      password: hashedPassword,
      vehicle_type,
      status,
      rating,
      address,
      location
    });

    return handleSuccess(res, 201, "Courier successfully added", courier);
  } catch (err) {
    return handleError(res, 500, "Error adding courier", err.message);
  }
};

const getAllCouriers = async (req, res) => {
  try {
    const couriers = await Courier.findAll({
      attributes: { exclude: ["password"] }
    });
    return handleSuccess(res, 200, "Couriers retrieved successfully", couriers);
  } catch (err) {
    return handleError(res, 500, "Error retrieving couriers", err.message);
  }
};

const getCourierById = async (req, res) => {
  try {
    const { id } = req.params;
    const courier = await Courier.findByPk(id, {
      attributes: { exclude: ["password"] }
    });

    if (!courier) {
      return handleError(res, 404, "Courier not found");
    }

    return handleSuccess(res, 200, "Courier retrieved successfully", courier);
  } catch (err) {
    return handleError(res, 500, "Error retrieving courier", err.message);
  }
};

const updateCourier = async (req, res) => {
  try {
    const { id } = req.params;
    const courier = await Courier.findByPk(id);

    if (!courier) {
      return handleError(res, 404, "Courier not found");
    }

    const { error, value } = updateCourierValidationSchema.validate(req.body);
    if (error) {
      return handleError(res, 400, error.details.map(d => d.message).join(", "));
    }

    const { email, phone_number, password, branch_id } = value;

    const isBranchExists = await Branch.findByPk(branch_id)

    if (!isBranchExists) {
      return handleError(res, 400, `Branch with id: '${branch_id}' not found`)
    }

    if (email && email !== courier.email) {
      const existingCourier = await Courier.findOne({ where: { email } });
      if (existingCourier) {
        return handleError(res, 400, `This email: ${email} already exists`);
      }
    }

    if (phone_number && phone_number !== courier.phone_number) {
      const existingPhone = await Courier.findOne({ where: { phone_number } });
      if (existingPhone) {
        return handleError(res, 400, `This phone number: ${phone_number} already exists`);
      }
    }

    if (password) {
      value.password = await bcrypt.hash(password, 10);
    }

    await courier.update(value);
    return handleSuccess(res, 200, "Courier updated successfully", courier);
  } catch (err) {
    return handleError(res, 500, "Error updating courier", err.message);
  }
};

const deleteCourier = async (req, res) => {
  try {
    const { id } = req.params;
    const courier = await Courier.findByPk(id);

    if (!courier) {
      return handleError(res, 404, "Courier not found");
    }

    await courier.destroy();
    return handleSuccess(res, 200, "Courier deleted successfully", { deleted: courier.email });
  } catch (err) {
    return handleError(res, 500, "Error deleting courier", err.message);
  }
};

module.exports = {
  addCourier,
  getAllCouriers,
  getCourierById,
  updateCourier,
  deleteCourier
};
