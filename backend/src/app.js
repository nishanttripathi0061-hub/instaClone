const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const multer = require("multer");
const authRouter = require("./routes/auth.routes");
const postRouter = require("./routes/post.routes");
const userRouter = require("./routes/user.routes");

const app = express();
app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(express.json());
app.use(cookieParser());
app.use("/api/auth", authRouter);
app.use("/api/posts", postRouter);
app.use("/api/users", userRouter);

// saare routes ke BAAD, module.exports se PEHLE -- global error handler
app.use((err, req, res, next) => {
  if (err.name === "ValidationError") {
    const message = Object.values(err.errors)
      .map((e) => e.message)
      .join(" ");
    return res.status(400).json({ message });
  }

  if (err.name === "CastError") {
    return res.status(400).json({ message: `Invalid ${err.path}.` });
  }

  // same email/username se do requests ek saath aayein to DB 11000 deta hai
  if (err.code === 11000) {
    const fields = Object.keys(err.keyValue);
    const message =
      fields.length === 1
        ? `This ${fields[0]} is already registered.`
        : "This record already exists.";
    return res.status(409).json({ message });
  }

  if (err instanceof multer.MulterError) {
    return res.status(400).json({ message: err.message });
  }

  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Invalid JSON in request body." });
  }

  console.error(err);
  res.status(500).json({ message: "Something went wrong." });
});

module.exports = app;
