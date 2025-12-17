const express = require("express");
const {
  getDashboard,
  getClientDashboard,
  getHandymanDashboard,
} = require("../controllers/dashboardController");
const { protect, authorize } = require("../middleware/auth");

const router = express.Router();

// Universal dashboard endpoint (auto-detects role)
router.get("/", protect, getDashboard);

// Role-specific dashboard endpoints
router.get("/client", protect, authorize("client"), getClientDashboard);
router.get("/handyman", protect, authorize("handyman"), getHandymanDashboard);

module.exports = router;
