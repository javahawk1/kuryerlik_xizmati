const router = require("express").Router()

const {
    addService,
    getAllServices,
    getServiceById,
    updateService,
    deleteService
} = require("../controllers/service.controller")

router.post("/", addService)
router.get("/", getAllServices)
router.get("/:id", getServiceById)
router.put("/:id", updateService)
router.delete("/:id", deleteService)

module.exports = router