const likesModel = require("../models/likes.model");
const postModel = require("../models/post.model");
const { uploadImage } = require("../services/storage.service");
const mongoose = require("mongoose");

async function createPostController(req, res) {
  console.log(req.body); // text fields
  console.log(req.file); // image

  if (!req.file) {
    return res.status(400).json({ message: "Image is required." });
  }
  const imgUrl = await uploadImage(req.file);

  const post = await postModel.create({
    caption: req.body.caption,
    imgUrl,
    user: req.userId,
  });

  res.status(201).json({
    message: "Post created successfully.",
    post,
  });
}

async function getPostController(req, res) {
  const posts = await postModel
    .find({
      user: req.userId,
    })
    .sort({ createdAt: -1 });

  res.status(200).json({
    message: "Posts fetched successfully.",
    posts,
  });
}

async function getPostDetailsController(req, res) {
  const postId = req.params.postId;

  if (!mongoose.isValidObjectId(postId)) {
    return res.status(400).json({ message: "Invalid post ID." });
  }

  const post = await postModel.findById(postId);

  if (!post) {
    return res.status(404).json({ message: "Post not found." });
  }

  if (post.user.toString() !== req.userId) {
    return res
      .status(403)
      .json({ message: "You are not authorized to view this post." });
  }

  res.status(200).json({
    message: "Post fetched successfully.",
    post,
  });
}

async function getAllPostsController(req, res) {
  const posts = await postModel
    .find()
    .sort({ createdAt: -1 })
    .populate("user", "username profileImage");

  res.status(200).json({ message: "Posts fetched successfully.", posts });
}

async function likesController(req, res) {
  const user = req.userId;
  const post = req.params.postId;

  if (!mongoose.isValidObjectId(post)) {
    return res.status(400).json({
      message: "Invalid post ID",
    });
  }

  const isPostExist = await postModel.findById(post);
  if (!isPostExist) {
    return res.status(404).json({
      message: "Post not found",
    });
  }

  const isAlreadyLiked = await likesModel.findOne({ user, post });
  if (isAlreadyLiked) {
    return res.status(409).json({
      message: "You have already liked this post",
    });
  }

  const liked = await likesModel.create({
    user,
    post,
  });

  res.status(201).json({
    message: "Post Liked",
    liked,
  });
}

async function unlikeController(req, res) {
  const user = req.userId;
  const post = req.params.postId;

  if (!mongoose.isValidObjectId(post)) {
    return res.status(400).json({
      message: "Invalid post ID",
    });
  }

  const unliked = await likesModel.findOneAndDelete({ user, post });

  if (!unliked) {
    return res.status(404).json({ message: "You have not liked this post." });
  }

  res.status(200).json({ message: "Post unliked successfully." });
}

module.exports = {
  createPostController,
  getPostController,
  getPostDetailsController,
  getAllPostsController,
  likesController,
  unlikeController,
};
