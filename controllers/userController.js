const User = require("../models/User");

// @desc    Get all handymen
// @route   GET /api/users/handymen
// @access  Public
exports.getHandymen = async (req, res) => {
  try {
    const { category } = req.query;

    let query = { role: "handyman" };

    // Filter by category (skill) if provided
    if (category) {
      query.skills = { $in: [category] };
    }

    const handymen = await User.find(query).select("-password");

    res.status(200).json({
      success: true,
      count: handymen.length,
      data: handymen,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

// @desc    Get single user profile
// @route   GET /api/users/:id
// @access  Public
exports.getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        error: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      data: user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

// @desc    Update user profile
// @route   PUT /api/users/update
// @access  Private
exports.updateProfile = async (req, res) => {
  try {
    const fieldsToUpdate = {
      name: req.body.name,
      email: req.body.email,
    };

    // Only allow handymen to update these fields
    if (req.user.role === "handyman") {
      fieldsToUpdate.skills = req.body.skills;
      fieldsToUpdate.bio = req.body.bio;
      fieldsToUpdate.location = req.body.location;
      fieldsToUpdate.hourlyRate = req.body.hourlyRate;
    }

    // Remove undefined fields
    Object.keys(fieldsToUpdate).forEach(
      (key) => fieldsToUpdate[key] === undefined && delete fieldsToUpdate[key]
    );

    const user = await User.findByIdAndUpdate(req.user.id, fieldsToUpdate, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      data: user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};
