const router = require("express").Router()

const {
    addAdmin,
    getAllAdmins,
    getAdminById,
    updateAdmin,
    deleteAdmin
} = require("../controllers/admin.controller")

const {
    login,
    logout,
    refresh
} = require("../controllers/admin.auth")

router.post("/login", login)
router.post("/logout", logout)
router.post("/refresh", refresh)

router.post("/", addAdmin)
router.get("/", getAllAdmins)
router.get("/:id", getAdminById)
router.put("/:id", updateAdmin)
router.delete("/:id", deleteAdmin)

module.exports = router