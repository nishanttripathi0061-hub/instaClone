const express = require("express");
const authController = require("../controllers/auth.controller");
const authRouter = express.Router();

// post api
authRouter.post("/register", authController.resgisterController);

// login api
authRouter.post("/login", authController.loginController);

module.exports = authRouter;
