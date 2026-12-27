const postModel = require("../models/post.model");
const { uploadImage } = require("../services/storage.service");

async function createPostController(req, res) {
  console.log(req.body); // text fields
  console.log(req.file); // image

  if (!req.file) {
    return res.status(400).json({ message: "image zaroori hai" });
  }
  const imgUrl = await uploadImage(req.file);

  const post = await postModel.create({
    caption: req.body.caption,
    imgUrl,
    user: req.userId,
  });

  res.status(201).json({
    message:"post created succesfully",
    post
  })
}


module.exports = {
  createPostController,
};
