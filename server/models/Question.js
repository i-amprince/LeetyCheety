const mongoose = require("mongoose");

const QuestionSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    link: { type: String, required: true },
    difficulty: {
      type: String,
      enum: ["green", "yellow", "orange", "red"],
      required: true,
    },
    status: {
      type: String,
      enum: ["Solved", "Unsolved", "Revising"],
      default: "Unsolved",
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    hint: String,
    solution: String,
    categories: [String],
    createdAt: { type: Date, default: Date.now },
    solvedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Question", QuestionSchema);
