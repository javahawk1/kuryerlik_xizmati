const router = require("express").Router()

const {
    addOrder,
    getAllOrders,
    getOrderById,
    updateOrder,
    deleteOrder
} = require("../controllers/order.controller")

router.post("/", addOrder)
router.get("/", getAllOrders)
router.get("/:id", getOrderById)
router.put("/:id", updateOrder)
router.delete("/:id", deleteOrder)

module.exports = router