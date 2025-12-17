const Message = require("../models/Message");

// @desc    Send a message
// @route   POST /api/messages
// @access  Private
exports.sendMessage = async (req, res) => {
  try {
    const { receiver, job, text } = req.body;

    if (!receiver || !job || !text) {
      return res.status(400).json({
        success: false,
        error: "Please provide receiver, job, and message text",
      });
    }

    const message = await Message.create({
      sender: req.user.id,
      receiver,
      job,
      text,
    });

    const populatedMessage = await Message.findById(message._id)
      .populate("sender", "name email role")
      .populate("receiver", "name email role")
      .populate("job", "title");

    res.status(201).json({
      success: true,
      data: populatedMessage,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

// @desc    Get user's inbox (received messages)
// @route   GET /api/messages/inbox
// @access  Private
exports.getInbox = async (req, res) => {
  try {
    const { job } = req.query;

    let query = {
      $or: [{ receiver: req.user.id }, { sender: req.user.id }],
    };

    // Filter by job if provided
    if (job) {
      query.job = job;
    }

    const messages = await Message.find(query)
      .populate("sender", "name email role")
      .populate("receiver", "name email role")
      .populate("job", "title")
      .sort("-createdAt");

    res.status(200).json({
      success: true,
      count: messages.length,
      data: messages,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

// @desc    Get messages for a specific job
// @route   GET /api/messages/job/:jobId
// @access  Private
exports.getJobMessages = async (req, res) => {
  try {
    const messages = await Message.find({
      job: req.params.jobId,
      $or: [{ receiver: req.user.id }, { sender: req.user.id }],
    })
      .populate("sender", "name email role")
      .populate("receiver", "name email role")
      .sort("createdAt");

    res.status(200).json({
      success: true,
      count: messages.length,
      data: messages,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};
