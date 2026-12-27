const express = require('express');
const multer = require("multer");
const { createPostController } = require('../controllers/post.controller');
const authMiddleware = require('../middlewares/auth.middleware');

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 6* 1024 * 1024 }, // max 6 MB
});


const postRouter = express.Router();



// post api  createPost [protected] -- only those can request who 
// have the valid token and if not we sent res 401...(unauthorised access)


postRouter.post("/" ,authMiddleware ,upload.single('image'), createPostController )


module.exports = postRouter;
