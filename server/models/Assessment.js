const mongoose = require("mongoose");

// Align schema to required fields
const assessmentSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  assessmentType: {
    type: String,
    enum: ["PHQ-9", "GAD-7", "GHQ"],
    required: true,
  },
  responses: {
    type: [Number],
    required: true,
  },
  score: {
    type: Number,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Assessment", assessmentSchema);
