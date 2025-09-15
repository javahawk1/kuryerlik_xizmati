const router = require("express").Router()

const {
    addBranch,
    getAllBranchs,
    getBranchById,
    updateBranch,
    deleteBranch
} = require("../controllers/branch.controller")

router.post("/", addBranch)
router.get("/", getAllBranchs)
router.get("/:id", getBranchById)
router.put("/:id", updateBranch)
router.delete("/:id", deleteBranch)

module.exports = router