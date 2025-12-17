const express = require("express");
const {
  createJob,
  getJobs,
  getJob,
  updateJobStatus,
  getMyJobs,
} = require("../controllers/jobController");
const { protect, authorize } = require("../middleware/auth");

const router = express.Router();

router.post("/", protect, authorize("client"), createJob);
router.get("/", getJobs);
router.get("/my/jobs", protect, authorize("client"), getMyJobs);
router.get("/:id", getJob);
router.put("/:id/status", protect, authorize("client"), updateJobStatus);

module.exports = router;
