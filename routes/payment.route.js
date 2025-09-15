const router = require("express").Router()

const {
    addPayment,
    getAllPayments,
    getPaymentById,
    updatePayment,
    deletePayment
} = require("../controllers/payment.controller")

router.post("/", addPayment)
router.get("/", getAllPayments)
router.get("/:id", getPaymentById)
router.put("/:id", updatePayment)
router.delete("/:id", deletePayment)

module.exports = router