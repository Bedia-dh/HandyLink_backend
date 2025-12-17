const Job = require("../models/Job");

// @desc    Create a new job
// @route   POST /api/jobs
// @access  Private (Client only)
exports.createJob = async (req, res) => {
  try {
    // Add client to req.body
    req.body.client = req.user.id;

    const job = await Job.create(req.body);

    res.status(201).json({
      success: true,
      data: job,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

// @desc    Get all open jobs
// @route   GET /api/jobs
// @access  Public
exports.getJobs = async (req, res) => {
  try {
    const { status, category, client } = req.query;

    let query = {};

    // Filter by status
    if (status) {
      query.status = status;
    } else {
      // Default to open jobs only
      query.status = "open";
    }

    // Filter by category
    if (category) {
      query.category = category;
    }

    // Filter by client (for client's own jobs)
    if (client) {
      query.client = client;
    }

    const jobs = await Job.find(query)
      .populate("client", "name email")
      .populate("handyman", "name email skills")
      .sort("-createdAt");

    res.status(200).json({
      success: true,
      count: jobs.length,
      data: jobs,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

// @desc    Get single job
// @route   GET /api/jobs/:id
// @access  Public
exports.getJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id)
      .populate("client", "name email")
      .populate("handyman", "name email skills hourlyRate");

    if (!job) {
      return res.status(404).json({
        success: false,
        error: "Job not found",
      });
    }

    res.status(200).json({
      success: true,
      data: job,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

// @desc    Update job status
// @route   PUT /api/jobs/:id/status
// @access  Private (Client only - owner of the job)
exports.updateJobStatus = async (req, res) => {
  try {
    let job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({
        success: false,
        error: "Job not found",
      });
    }

    // Make sure user is job owner
    if (job.client.toString() !== req.user.id && req.user.role !== "client") {
      return res.status(401).json({
        success: false,
        error: "Not authorized to update this job",
      });
    }

    const { status, handyman } = req.body;

    // If status is being changed to accepted, require handyman
    if (status === "accepted" && !handyman) {
      return res.status(400).json({
        success: false,
        error: "Please specify a handyman to accept the job",
      });
    }

    const updateData = { status };
    if (handyman) {
      updateData.handyman = handyman;
    }

    job = await Job.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true,
    })
      .populate("client", "name email")
      .populate("handyman", "name email skills");

    res.status(200).json({
      success: true,
      data: job,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

// @desc    Get client's jobs
// @route   GET /api/jobs/my/jobs
// @access  Private (Client only)
exports.getMyJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ client: req.user.id })
      .populate("handyman", "name email skills")
      .sort("-createdAt");

    res.status(200).json({
      success: true,
      count: jobs.length,
      data: jobs,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};
