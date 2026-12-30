const mongoose = require("mongoose");
const followModel = require("../models/follow.model");
const userModel = require("../models/user.model");
const likesModel = require("../models/likes.model");
const { response } = require("express");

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

  const existing = await followModel.findOne({ follower, followee });
  if (existing?.status === "accepted") {
    return res.status(409).json({
      message: "You are already following this user.",
    });
  }
  if (existing?.status === "pending") {
    return res.status(409).json({
      message: "Follow request is already sent.",
    });
  }
  if (existing) {
    // yahan sirf "rejected" bcha hai, to request dobra bhejo
    existing.status = "pending";
    await existing.save();
    return res.status(200).json({
      message: "Follow request sent.",
      follow: existing,
    });
  }
  const follow = await followModel.create({
    follower,
    followee,
  });
  res.status(201).json({
    message: "Follow request sent",
    follow,
  });
}

async function getFollowRequestsController(req, res) {
  const requests = await followModel
    .find({ followee: req.userId, status: "pending" })
    .sort({ createdAt: -1 })
    .populate("follower", "username profileImage");
  res.status(200).json({
    message: "Follow requests fetched successfully.",
    requests,
  });
}

async function acceptRequestController(req, res) {
  const requestId = req.params.requestId;

  if (!mongoose.isValidObjectId(requestId)) {
    return res.status(400).json({ message: "Invalid request ID." });
  }

  const requestAccepted = await followModel.findOneAndUpdate(
    { _id: requestId, followee: req.userId, status: "pending" }, // kise dhoondhna hai
    { status: "accepted" }, // kya badalna hai
    { returnDocument: "after" }, // badla hua document do
  );

  if (!requestAccepted) {
    return res.status(404).json({ message: "Follow request not found." });
  }

  res
    .status(200)
    .json({ message: "Follow request accepted.", requestAccepted });
}

async function rejectRequestController(req, res) {
  const requestId = req.params.requestId;
  if (!mongoose.isValidObjectId(requestId)) {
    return res.status(400).json({
      message: "Invalid request ID",
    });
  }

  const requestRejected = await followModel.findOneAndUpdate(
    {
      _id: requestId,
      followee: req.userId,
      status: "pending",
    },
    {
      status: "rejected",
    },
    {
      returnDocument: "after",
    },
  );

  if (!requestRejected) {
    return res.status(404).json({
      message: "Follow request not found",
    });
  }
  res
    .status(200)
    .json({ message: "Follow request rejected.", requestRejected });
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

async function followersList(req, res) {
  const list = await followModel
    .find({ followee: req.userId, status: "accepted" })
    .sort({ createdAt: -1 })
    .populate("follower", "profileImage , username");

  res.status(200).json({
    message: "Followers fetched successfully.",
    list, // koi nahi mila to apne aap []
  });
}

async function followingList(req, res) {
  const list = await followModel
    .find({ follower: req.userId, status: "accepted" })
    .sort({ createdAt: -1 })
    .populate("followee", "profileImage , username");

  res.status(200).json({
    message: "Following fetched successfully.",
    list, // koi nahi mila to apne aap []
  });
}



module.exports = {
  followUserController,
  unfollowUserController,
  getFollowRequestsController,
  acceptRequestController,
  rejectRequestController,
  followersList,
  followingList
};
