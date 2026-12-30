const express = require("express");
const authController = require("../controllers/auth.controller");
const authMiddleware = require("../middlewares/auth.middleware");
const authRouter = express.Router();

// post api
authRouter.post("/register", authController.resgisterController);

// login api
authRouter.post("/login", authController.loginController);

authRouter.get("/get-me" , authMiddleware , authController.getMeController )

module.exports = authRouter;
