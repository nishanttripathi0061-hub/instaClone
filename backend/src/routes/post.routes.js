const express = require("express");
const multer = require("multer");
const {
  createPostController,
  getPostController,
  getPostDetailsController,
  getAllPostsController,
  likesController,
  unlikeController
} = require("../controllers/post.controller");
const authMiddleware = require("../middlewares/auth.middleware");


const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 6 * 1024 * 1024 }, // max 6 MB
});

const postRouter = express.Router();

// post api  createPost [protected] -- only those can request who
// have the valid token and if not we sent res 401...(unauthorised access)
postRouter.post(
  "/",
  authMiddleware,
  upload.single("image"),
  createPostController,
);

// get /api/posts -- fetch all the notes of the specific user..
postRouter.get("/", authMiddleware, getPostController);

// get/api/posts/details/:postId --
// return an detail about specific post with the id , also check weather the post belongs to the user where the req came from
postRouter.get("/details/:postId", authMiddleware, getPostDetailsController);

// get/api/all-post -- fetch all posts
postRouter.get("/all-post" , authMiddleware , getAllPostsController)
// post /api/posts/likes/:postId -- like post
postRouter.post("/like/:postId" , authMiddleware , likesController )
// post /api/post/unlike/:postId -- unlike Post
postRouter.post("/unlike/:postId" , authMiddleware , unlikeController)


module.exports = postRouter;
