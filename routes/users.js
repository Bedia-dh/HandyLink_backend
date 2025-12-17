const express = require("express");
const {
  getHandymen,
  getUserProfile,
  updateProfile,
} = require("../controllers/userController");
const { protect } = require("../middleware/auth");

const router = express.Router();

router.get("/handymen", getHandymen);
router.get("/:id", getUserProfile);
router.put("/update", protect, updateProfile);

module.exports = router;
