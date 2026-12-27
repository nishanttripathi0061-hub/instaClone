const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

 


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

  const hash = await bcrypt.hash(password , 10);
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

  

  const isPassMatched = await bcrypt.compare(password , user.password)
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
