const mongoose = require("mongoose");

const postSchema = new mongoose.Schema(
  {
    postTitle: { type: String, required: true },
    postContent: { type: String, required: true },
    authorId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  },
  {
    timestamps: true,
    collection: "posts",
  }
);

const post = mongoose.model("Post", postSchema);

module.exports = post;