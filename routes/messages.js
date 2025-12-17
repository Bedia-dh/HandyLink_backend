const express = require("express");
const {
  sendMessage,
  getInbox,
  getJobMessages,
} = require("../controllers/messageController");
const { protect } = require("../middleware/auth");

const router = express.Router();

router.post("/", protect, sendMessage);
router.get("/inbox", protect, getInbox);
router.get("/job/:jobId", protect, getJobMessages);

module.exports = router;
