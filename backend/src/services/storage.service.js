const ImageKit = require("@imagekit/nodejs");
const {toFile} = ImageKit;

const imageKit = new ImageKit({
    privateKey: process.env.IMAGE_KIT_PRIVATE_KEY
})

async function uploadImage(file){
    const result = await imageKit.files.upload({
      file: await toFile(file.buffer, file.originalname),
      fileName: file.originalname,
      folder: "/insta-clone/posts",
    });

    return result.url;
}

module.exports = { uploadImage };