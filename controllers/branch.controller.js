const { Branch } = require("../models")
const { handleError, handleSuccess } = require("../helpers/responseHandler")
const branchValidationSchema = require("../validation/branch.joi")


const addBranch = async (req, res) => {
    try {
        const { error } = branchValidationSchema.validate(req.body, { abortEarly: false })
        if (error) {
            return handleError(res, 400, error.details.map(d => d.message).join(", "))
        }

        const { name, address, location, phone_number, status } = req.body

        const isNameExists = await Branch.findOne({ where: { name } })
        if (isNameExists) {
            return handleError(res, 400, `name: '${name}' is already exists`)
        }

        const isPhoneNumberExists = await Branch.findOne({ where: { phone_number } })
        if (isPhoneNumberExists) {
            return handleError(res, 400, `phone_number: '${phone_number}' is already exists`)
        }

        const data = await Branch.create({ name, address, location, phone_number, status })
        return handleSuccess(res, 201, "Branch successfully added", data)
    } catch (err) {
        return handleError(res, 500, "Error adding branch", err.message)
    }
}

const getAllBranchs = async (req, res) => {
    try {
        const data = await Branch.findAll()
        return handleSuccess(res, 200, "Branches retrieved successfully", data)
    } catch (err) {
        return handleError(res, 500, "Error retrieving branches", err.message)
    }
}

const getBranchById = async (req, res) => {
    try {
        const { id } = req.params
        const branch = await Branch.findByPk(id)

        if (!branch) {
            return handleError(res, 404, "Branch not found")
        }

        return handleSuccess(res, 200, "Branch retrieved successfully", branch)
    } catch (err) {
        return handleError(res, 500, "Error retrieving branch", err.message)
    }
}

const updateBranch = async (req, res) => {
    try {
        const { id } = req.params
        const branch = await Branch.findByPk(id)

        if (!branch) {
            return handleError(res, 404, "Branch not found")
        }

        const updateSchema = branchValidationSchema.fork(
            ["name", "address", "location", "phone_number", "status"],
            field => field.optional()
        )

        const { error } = updateSchema.validate(req.body, { abortEarly: false })
        if (error) {
            return handleError(res, 400, error.details.map(d => d.message).join(", "))
        }

        const { name, phone_number, status } = req.body

        if (name) {
            const isNameExists = await Branch.findOne({ where: { name } });
            if (isNameExists) {
                return handleError(res, 400, `name: '${name}' is already exists`)
            }
        }

        if (phone_number) {
            const isPhoneExists = await Branch.findOne({ where: { phone_number } })
            if (isPhoneExists) {
                return handleError(res, 400, `phone_number: '${phone_number}' is already exists`)
            }
        }

        await branch.update(req.body)
        return handleSuccess(res, 200, "Branch updated successfully", branch)
    } catch (err) {
        return handleError(res, 500, "Error updating branch", err.message)
    }
}

const deleteBranch = async (req, res) => {
    try {
        const { id } = req.params
        const branch = await Branch.findByPk(id)

        if (!branch) {
            return handleError(res, 404, "Branch not found")
        }

        await branch.destroy()
        return handleSuccess(res, 200, "Branch deleted successfully", { deleted: branch.name })
    } catch (err) {
        return handleError(res, 500, "Error deleting branch", err.message)
    }
}

module.exports = {
    addBranch,
    getAllBranchs,
    getBranchById,
    updateBranch,
    deleteBranch,
}
