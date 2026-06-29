const Comment = require("../models/Comment");
const Post = require("../models/Post");

// ==========================
// Add Comment
// ==========================
const addComment = async (req, res) => {
  try {
    const { comment } = req.body;

    if (!comment) {
      return res.status(400).json({
        success: false,
        message: "Comment is required",
      });
    }

    const post = await Post.findById(req.params.postId);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: "Post Not Found",
      });
    }

    const newComment = await Comment.create({
      comment,
      post: req.params.postId,
      user: req.user.id,
    });

    res.status(201).json({
      success: true,
      message: "Comment Added Successfully",
      comment: newComment,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// ==========================
// Get Comments
// ==========================
const getComments = async (req, res) => {
  try {
    const comments = await Comment.find({
      post: req.params.postId,
    })
      .populate("user", "username email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: comments.length,
      comments,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// ==========================
// Update Comment
// ==========================
const updateComment = async (req, res) => {
  try {
    const { comment } = req.body;

    const existingComment = await Comment.findById(req.params.id);

    if (!existingComment) {
      return res.status(404).json({
        success: false,
        message: "Comment Not Found",
      });
    }

    // Only comment owner can update
    if (existingComment.user.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "Not Authorized",
      });
    }

    existingComment.comment = comment || existingComment.comment;

    await existingComment.save();

    res.status(200).json({
      success: true,
      message: "Comment Updated Successfully",
      comment: existingComment,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// ==========================
// Delete Comment
// ==========================
const deleteComment = async (req, res) => {
  try {
    const existingComment = await Comment.findById(req.params.id);

    if (!existingComment) {
      return res.status(404).json({
        success: false,
        message: "Comment Not Found",
      });
    }

    // Only comment owner can delete
    if (existingComment.user.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "Not Authorized",
      });
    }

    await existingComment.deleteOne();

    res.status(200).json({
      success: true,
      message: "Comment Deleted Successfully",
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// ==========================
// Export Controllers
// ==========================
module.exports = {
  addComment,
  getComments,
  updateComment,
  deleteComment,
};