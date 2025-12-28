const express = require("express");
const Question = require("../models/Question");
const auth = require("../middleware/auth");

const router = express.Router();

/**
 * CREATE question (user-specific)
 */
router.post("/", auth, async (req, res) => {
  try {
    const question = await Question.create({
      ...req.body,
      user: req.user.id,
    });

    res.status(201).json(question);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

/**
 * READ all questions of logged-in user
 */
router.get("/", auth, async (req, res) => {
  try {
    const questions = await Question.find({
      user: req.user.id,
    }).sort({ createdAt: -1 });

    res.json(questions);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/**
 * UPDATE question (only owner)
 */
router.put("/:id", auth, async (req, res) => {
  try {
    const updated = await Question.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      req.body,
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ error: "Question not found" });
    }

    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

/**
 * DELETE question (only owner)
 */
router.delete("/:id", auth, async (req, res) => {
  try {
    const deleted = await Question.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!deleted) {
      return res.status(404).json({ error: "Question not found" });
    }

    res.json({ success: true });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
