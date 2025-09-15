const router = require("express").Router()

const {
    addCourier,
    getAllCouriers,
    getCourierById,
    updateCourier,
    deleteCourier
} = require("../controllers/courier.controller")

const {
    login,
    logout,
    refresh
} = require("../controllers/courier.auth")

router.post("/login", login)
router.post("/logout", logout)
router.post("/refresh", refresh)

router.post("/", addCourier)
router.get("/", getAllCouriers)
router.get("/:id", getCourierById)
router.put("/:id", updateCourier)
router.delete("/:id", deleteCourier)

module.exports = router