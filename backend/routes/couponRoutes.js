const express = require("express");
const {
  createCupon,
  getAllCupons,
  updateCupon,
  deleteCupon,
} = require("../controller/cuponController");
const { authMiddleware, isAdmin } = require("../middleware/authMiddleware");
const router = express.Router();

router.post("/", authMiddleware, isAdmin, createCupon);
router.get("/all-coupons", authMiddleware, isAdmin, getAllCupons);
router.put("/:id", authMiddleware, isAdmin, updateCupon);
router.delete("/:id", authMiddleware, isAdmin, deleteCupon);

module.exports = router;
