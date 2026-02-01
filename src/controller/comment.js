const CommentModel = require("../models/comment");
const PostModel = require("../models/post");
const UserModel = require("../models/user");
const mongoose = require("mongoose");

const createComment = async (req, res) => {
  try {
    const { commentContent, postId, authorId } = req.body;

    if (!mongoose.Types.ObjectId.isValid(postId) || !mongoose.Types.ObjectId.isValid(authorId)) {
      return res.status(400).json({ message: "Invalid postId or authorId" });
    }

    const isExistPost = await PostModel.findById(postId);
    const isExistAuthor = await UserModel.findById(authorId);

    if (!isExistPost || !isExistAuthor) {
      return res.status(400).json({ message: "Post or Author does not exist" });
    }

    const newComment = new CommentModel({
      commentContent,
      postId,
      authorId,
    });

    const savedComment = await newComment.save();

    res
      .status(201)
      .json({ message: "Comment created successfully", data: savedComment });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Server Error", error: error.message });
  }
};

const getCommentsByPostId = async (req, res) => {
  try {
    const { postId } = req.params;
    const { page = 1, limit = 10 } = req.query;

    if (!mongoose.Types.ObjectId.isValid(postId)) {
      return res.status(400).json({ message: "Invalid postId" });
    }

    const comments = await CommentModel.find({ postId })
      .skip((page - 1) * limit)
      .limit(limit)
      .populate("authorId", "userFullName userEmail")
      .exec();

    res
      .status(200)
      .json({ message: "Comments fetched successfully", data: comments });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Server Error", error: error.message });
  }
};

const getCommentById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid comment id" });
    }

    const comment = await CommentModel.findById(id)
      .populate("authorId", "userFullName userEmail")
      .populate("postId", "postTitle");

    if (!comment) {
      return res.status(404).json({ message: "Comment not found" });
    }

    res.status(200).json({ message: "Comment fetched successfully", data: comment });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

const updateComment = async (req, res) => {
  try {
    const { id } = req.params;
    const { commentContent } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid comment id" });
    }

    const comment = await CommentModel.findByIdAndUpdate(
      id,
      { commentContent },
      { new: true }
    ).populate("authorId", "userFullName userEmail");

    if (!comment) {
      return res.status(404).json({ message: "Comment not found" });
    }

    res.status(200).json({ message: "Comment updated successfully", data: comment });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

const deleteComment = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid comment id" });
    }

    const comment = await CommentModel.findByIdAndDelete(id);

    if (!comment) {
      return res.status(404).json({ message: "Comment not found" });
    }

    res.status(200).json({ message: "Comment deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

module.exports = {
  createComment,
  getCommentsByPostId,
  getCommentById,
  updateComment,
  deleteComment,
};
