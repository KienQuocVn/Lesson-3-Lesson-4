const PostModal = require("../models/post");
const UserModal = require("../models/user");
const mongoose = require("mongoose");

const createPost = async (req, res) => {
  try {
    const { postTitle, postContent, authorId } = req.body;

    if (!mongoose.Types.ObjectId.isValid(authorId)) {
      return res.status(400).json({ message: "Invalid authorId" });
    }

    const isExitsAuthor = await UserModal.findById(authorId);

    if (!isExitsAuthor) {
      return res.status(400).json({ message: "Author does not exist" });
    }

    const newPost = new PostModal({
      postTitle,
      postContent,
      authorId,
    });

    const savedPost = await newPost.save();

    res
      .status(201)
      .json({ message: "Post created successfully", data: savedPost });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Server Error", error: error.message });
  }
};

const getPosts = async (req, res) => {
  const { page = 1, limit = 10 } = req.query;

  try {
    const posts = await PostModal.find()
      .skip((page - 1) * limit)
      .limit(limit)
      .populate("authorId", "name email")
      .exec();

    res
      .status(200)
      .json({ message: "Posts fetched successfully", data: posts });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Server Error", error: error.message });
  }
};

const getPostById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid post id" });
    }

    const post = await PostModal.findById(id).populate("authorId", "userFullName userEmail");

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    res.status(200).json({ message: "Post fetched successfully", data: post });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

const updatePost = async (req, res) => {
  try {
    const { id } = req.params;
    const { postTitle, postContent } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid post id" });
    }

    const post = await PostModal.findByIdAndUpdate(
      id,
      { postTitle, postContent },
      { new: true }
    );

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    res.status(200).json({ message: "Post updated successfully", data: post });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

const deletePost = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid post id" });
    }

    const post = await PostModal.findByIdAndDelete(id);

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    res.status(200).json({ message: "Post deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

module.exports = {
    createPost, 
    getPosts,
    getPostById,
    updatePost,
    deletePost,
};