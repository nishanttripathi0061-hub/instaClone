const express = require("express");
const {
  followUserController,
  unfollowUserController,
  getFollowRequestsController,
  acceptRequestController,
  rejectRequestController,
  followersList,
  followingList,
} = require("../controllers/user.controller");
const authMiddleware = require("../middlewares/auth.middleware");

const userRouter = express.Router();

userRouter.post("/follow/:id", authMiddleware, followUserController);
userRouter.post("/unfollow/:id", authMiddleware, unfollowUserController);
userRouter.get("/requests", authMiddleware, getFollowRequestsController);
userRouter.post(
  "/requests/accept/:requestId",
  authMiddleware,
  acceptRequestController,
);
userRouter.post(
  "/requests/reject/:requestId",
  authMiddleware,
  rejectRequestController,
);
userRouter.get("/followers" , authMiddleware , followersList)
userRouter.get("/following", authMiddleware, followingList);

module.exports = userRouter;
