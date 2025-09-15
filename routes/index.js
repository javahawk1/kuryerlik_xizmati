const router = require("express").Router()

const branchRouter = require("./branch.route")
const adminRouter = require("./admin.route")
const courierRouter = require("./courier.route")
const userRouter = require("./user.route")
const serviceRouter = require("./service.route")
const orderRouter = require("./order.route")
const paymentRouter = require("./payment.route")
const orderItemRouter = require("./order_item.route")

router.use("/branch", branchRouter)
router.use("/admin", adminRouter)
router.use("/courier", courierRouter)
router.use("/user", userRouter)
router.use("/service", serviceRouter)
router.use("/order", orderRouter)
router.use("/payment", paymentRouter)
router.use("/order_item", orderItemRouter)

module.exports = router 