const mongoose = require("mongoose");
const followModel = require("../models/follow.model");
const userModel = require("../models/user.model");

async function followUserController(req, res) {
  const follower = req.userId;
  const followee = req.params.id;

  if (!mongoose.isValidObjectId(followee)) {
    return res.status(400).json({ message: "Invalid user ID." });
  }

  if (follower === followee) {
    return res.status(400).json({
      message: "You cannot follow yourself",
    });
  }
  const user = await userModel.findById(followee);
  if (!user) {
    return res.status(404).json({ message: "User not found." });
  }

  const alreadyFollowing = await followModel.findOne({
    follower,
    followee,
  });

  if (alreadyFollowing) {
    return res.status(409).json({
      message: "You are already following this user.",
    });
  }

  const follow = await followModel.create({
    follower,
    followee,
  });
  res.status(201).json({
    message: "User followed successfully",
    follow,
  });
}

async function unfollowUserController(req, res) {
  const follower = req.userId;
  const followee = req.params.id;

  if (!mongoose.isValidObjectId(followee)) {
    return res.status(400).json({
      message: "Invalid User ID",
    });
  }

  const unfollow = await followModel.findOneAndDelete({ follower, followee });
  if (!unfollow) {
    return res.status(404).json({
      message: "You are not following this user",
    });
  }
  res.status(200).json({
    message: "User unfollowed successfully",
  });
}

module.exports = {
  followUserController,
  unfollowUserController,
};
