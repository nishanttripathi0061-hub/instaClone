const mongoose = require("mongoose");

const postSchema = mongoose.Schema(
  {
    caption: {
      type: String,
      default: "",
    },
    imgUrl: {
      type: String,
      required: [true, "Image URL is required to create a post."],
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "users",
      required: [true, "User ID is required to create a post."],
    },
  },
  { timestamps: true },
);

const postModel = mongoose.model("posts", postSchema);
module.exports = postModel;
