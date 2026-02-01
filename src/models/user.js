const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    userEmail: { type: String, required: true, unique: true },
    userFullName: { type: String, required: true },
  },
  {
    timestamps: true,
    collection: "users",
  }
);

const User = mongoose.model("User", userSchema);

module.exports = User;