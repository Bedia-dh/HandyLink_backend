const Job = require("../models/Job");
const Message = require("../models/Message");
const User = require("../models/User");

// @desc    Get client dashboard data
// @route   GET /api/dashboard/client
// @access  Private (Client only)
exports.getClientDashboard = async (req, res) => {
  try {
    const clientId = req.user.id;

    // Get job statistics
    const totalJobs = await Job.countDocuments({ client: clientId });
    const activeJobs = await Job.countDocuments({
      client: clientId,
      status: "accepted",
    });
    const completedJobs = await Job.countDocuments({
      client: clientId,
      status: "completed",
    });
    const pendingBids = await Job.countDocuments({
      client: clientId,
      status: "open",
    });

    // Calculate total spent on completed jobs
    const completedJobsWithBudget = await Job.find({
      client: clientId,
      status: "completed",
      budget: { $exists: true, $ne: null },
    });
    const totalSpent = completedJobsWithBudget.reduce(
      (sum, job) => sum + (job.budget || 0),
      0
    );

    // Get recent jobs (last 5) with different statuses
    const recentJobs = await Job.find({ client: clientId })
      .populate("handyman", "name email skills hourlyRate")
      .sort("-createdAt")
      .limit(5);

    // Get unread messages count (messages where user is receiver)
    const unreadMessages = await Message.countDocuments({
      receiver: clientId,
      // You could add a 'read' field to Message schema for better tracking
    });

    // Get recent messages (last 5)
    const recentMessages = await Message.find({
      $or: [{ sender: clientId }, { receiver: clientId }],
    })
      .populate("sender", "name role")
      .populate("receiver", "name role")
      .populate("job", "title")
      .sort("-createdAt")
      .limit(5);

    // Active jobs with pending messages
    const activeJobsWithMessages = await Job.aggregate([
      {
        $match: { client: req.user._id, status: { $in: ["open", "accepted"] } },
      },
      {
        $lookup: {
          from: "messages",
          localField: "_id",
          foreignField: "job",
          as: "messages",
        },
      },
      {
        $project: {
          title: 1,
          status: 1,
          category: 1,
          messageCount: { $size: "$messages" },
        },
      },
      { $match: { messageCount: { $gt: 0 } } },
      { $limit: 5 },
    ]);

    res.status(200).json({
      success: true,
      data: {
        user: {
          id: req.user._id,
          name: req.user.name,
          email: req.user.email,
          role: req.user.role,
        },
        statistics: {
          totalJobs,
          activeJobs,
          completedJobs,
          totalSpent,
          pendingBids,
          unreadMessages,
        },
        recentJobs,
        recentMessages,
        activeJobsWithMessages,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

// @desc    Get handyman dashboard data
// @route   GET /api/dashboard/handyman
// @access  Private (Handyman only)
exports.getHandymanDashboard = async (req, res) => {
  try {
    const handymanId = req.user.id;

    // Get job statistics for this handyman
    const totalJobs = await Job.countDocuments({
      handyman: handymanId,
    });

    const activeBids = await Job.countDocuments({
      handyman: handymanId,
      status: "accepted",
    });

    const jobsWon = await Job.countDocuments({
      handyman: handymanId,
      status: "completed",
    });

    // Calculate total earnings from completed jobs
    const completedJobsWithBudget = await Job.find({
      handyman: handymanId,
      status: "completed",
      budget: { $exists: true, $ne: null },
    });
    const totalEarnings = completedJobsWithBudget.reduce(
      (sum, job) => sum + (job.budget || 0),
      0
    );

    // Get available jobs matching handyman's skills
    const availableJobs = await Job.find({
      status: "open",
      category: { $in: req.user.skills },
    })
      .populate("client", "name email")
      .sort("-createdAt")
      .limit(10);

    const availableJobsCount = await Job.countDocuments({
      status: "open",
      category: { $in: req.user.skills },
    });

    // Get current bids (jobs handyman is working on or completed)
    const currentBids = await Job.find({
      handyman: handymanId,
      status: { $in: ["accepted", "completed"] },
    })
      .populate("client", "name email")
      .sort("-createdAt");

    // Get completed jobs
    const completedJobs = await Job.find({
      handyman: handymanId,
      status: "completed",
    })
      .populate("client", "name email")
      .sort("-createdAt")
      .limit(5);

    // Get unread messages count
    const unreadMessages = await Message.countDocuments({
      receiver: handymanId,
    });

    // Get recent messages
    const recentMessages = await Message.find({
      $or: [{ sender: handymanId }, { receiver: handymanId }],
    })
      .populate("sender", "name role")
      .populate("receiver", "name role")
      .populate("job", "title")
      .sort("-createdAt")
      .limit(5);

    // Get jobs by category for recommendations
    const jobsByCategory = await Job.aggregate([
      { $match: { status: "open" } },
      { $group: { _id: "$category", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]);

    res.status(200).json({
      success: true,
      data: {
        user: {
          id: req.user._id,
          name: req.user.name,
          email: req.user.email,
          role: req.user.role,
          skills: req.user.skills,
          hourlyRate: req.user.hourlyRate,
        },
        statistics: {
          totalJobs,
          activeBids,
          jobsWon,
          totalEarnings,
          unreadMessages,
        },
        availableJobs,
        currentBids,
        completedJobs,
        recentMessages,
        jobsByCategory,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

// @desc    Get dashboard overview (works for both roles)
// @route   GET /api/dashboard
// @access  Private
exports.getDashboard = async (req, res) => {
  try {
    // Route to appropriate dashboard based on user role
    if (req.user.role === "client") {
      return exports.getClientDashboard(req, res);
    } else if (req.user.role === "handyman") {
      return exports.getHandymanDashboard(req, res);
    } else {
      return res.status(400).json({
        success: false,
        error: "Invalid user role",
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};
