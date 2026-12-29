const mongoose = require("mongoose");

const likesSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "users",
      required: [true, "user is required"],
    },
    post: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "posts",
      required: [true, "Post is required"],
    },
  },
  { timestamps: true },
);

likesSchema.index({ post: 1, user: 1 }, { unique: true });

const likesModel = mongoose.model("likes", likesSchema);
module.exports = likesModel;