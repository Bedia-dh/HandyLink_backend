const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema(
  {
    client: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    title: {
      type: String,
      required: [true, "Please add a job title"],
    },
    description: {
      type: String,
      required: [true, "Please add a description"],
    },
    category: {
      type: String,
      enum: ["plumbing", "electrical", "painting", "cleaning", "other"],
      required: [true, "Please specify a category"],
    },
    location: {
      type: String,
      required: [true, "Please add a location"],
    },
    budget: {
      type: Number,
      default: null,
    },
    status: {
      type: String,
      enum: ["open", "accepted", "completed"],
      default: "open",
    },
    handyman: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Job", jobSchema);
