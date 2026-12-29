const express = require('express');
const { followUserController , unfollowUserController } = require('../controllers/user.controller');
const authMiddleware = require('../middlewares/auth.middleware');




const userRouter = express.Router();


userRouter.post("/follow/:id"  , authMiddleware , followUserController)
userRouter.post("/unfollow/:id" , authMiddleware , unfollowUserController)




module.exports =userRouter;