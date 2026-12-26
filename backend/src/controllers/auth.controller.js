const userModel = require("../models/user.model");
const crypto = require("crypto");
const jwt = require("jsonwebtoken");

 


// resgister controller
async function resgisterController(req, res)  {
  const { email, username, password, bio, profileImage } = req.body;

  const isUserExists = await userModel.findOne({
    $or: [{ username }, { email }],
  });

  if (isUserExists) {
    return res.status(409).json({
      message:
        "User already exists : " +
        (isUserExists.email == email
          ? "email already exists"
          : "username already exists"),
    });
  }

  const hash = crypto.createHash("sha256").update(password).digest("hex");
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
    message: "user created successfully",
    user: {
      username: user.username,
      email: user.email,
      bio: user.bio,
      profileImage: user.profileImage,
    },
  });
};


// login controller
async function loginController (req, res)  {
  const { username, email, password } = req.body;

  const user = await userModel.findOne(email ? { email } : { username });

  if (!user) {
    return res.status(404).json({
      message: "user is not registered",
    });
  }

  const hash = crypto.createHash("sha256").update(password).digest("hex");

  const isPassMatched = user.password == hash;
  if (!isPassMatched) {
    return res.status(401).json({
      message: "invalid email or password.",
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
    message: "user logged in successfully",
    user: {
      username: user.username,
      email: user.email,
      bio: user.bio,
      profileImage: user.profileImage,
    },
  });
};


module.exports={
    resgisterController,
    loginController
}
