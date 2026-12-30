const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

// resgister controller
async function resgisterController(req, res) {
  const { email, username, password, bio, profileImage } = req.body;
  if (!username || !email || !password) {
    return res
      .status(400)
      .json({ message: "Username, email and password are required." });
  }

  const isUserExists = await userModel.findOne({
    $or: [{ username }, { email }],
  });

  if (isUserExists) {
    return res.status(409).json({
      message:
        "User already exists: " +
        (isUserExists.email == email
          ? "this email is already registered."
          : "this username is already taken."),
    });
  }

  const hash = await bcrypt.hash(password, 10);
  const user = await userModel.create({
    username,
    email,
    password: hash,
    bio,
    profileImage,
  });

  const token = jwt.sign(
    {
      id: user._id,
    },
    process.env.JWT_SECRET,
    { expiresIn: "1d" },
  );

  res.cookie("token", token);

  res.status(201).json({
    message: "User registered successfully.",
    user: {
      username: user.username,
      email: user.email,
      bio: user.bio,
      profileImage: user.profileImage,
    },
  });
}

// login controller
async function loginController(req, res) {
  const { username, email, password } = req.body;
  if ((!username && !email) || !password) {
    return res
      .status(400)
      .json({ message: "Username or email, and password are required." });
  }

  const user = await userModel.findOne(email ? { email } : { username });

  if (!user) {
    return res.status(404).json({
      message: "User not found.",
    });
  }

  const isPassMatched = await bcrypt.compare(password, user.password);
  if (!isPassMatched) {
    return res.status(401).json({
      message: "Invalid credentials.",
    });
  }

  const token = jwt.sign(
    {
      id: user._id,
    },
    process.env.JWT_SECRET,
    { expiresIn: "1d" },
  );

  res.cookie("token", token);

  res.status(200).json({
    message: "User logged in successfully.",
    user: {
      username: user.username,
      email: user.email,
      bio: user.bio,
      profileImage: user.profileImage,
    },
  });
}

async function getMeController(req, res) {
  
  const user = await userModel.findById(req.userId);
  if (!user) {
    return res.status(404).json({ message: "User not found." });
  }
  res.status(200).json({

    message: "User fetched successfully.",
    user: {
      username: user.username,
      email: user.email,
      bio: user.bio,
      profileImage: user.profileImage,
    },
  });
}

module.exports = {
  resgisterController,
  loginController,
  getMeController
};
