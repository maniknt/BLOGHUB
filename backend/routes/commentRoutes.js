const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  addComment,
  getComments,
  updateComment,
  deleteComment,
} = require("../controllers/commentController");

// Add Comment
router.post("/:postId", protect, addComment);

// Get Comments
router.get("/:postId", getComments);

// Update Comment
router.put("/:id", protect, updateComment);

// Delete Comment
router.delete("/:id", protect, deleteComment);

module.exports = router;