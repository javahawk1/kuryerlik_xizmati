const router = require("express").Router()

const {
    addOrderItem,
    getAllOrderItems,
    getOrderItemById,
    updateOrderItem,
    deleteOrderItem
} = require("../controllers/order_item.controller")

router.post("/", addOrderItem)
router.get("/", getAllOrderItems)
router.get("/:id", getOrderItemById)
router.put("/:id", updateOrderItem)
router.delete("/:id", deleteOrderItem)

module.exports = router