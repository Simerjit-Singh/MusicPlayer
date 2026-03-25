const { ImageKit } = require("@imagekit/nodejs");

const ImageKitClient = new ImageKit({
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
});

// async function uploadFile(file) {
//   const result = await ImageKitClient.files.upload({
//     file,
//     fileName: "music_" + Date.now(),
//     folder: "spotify-clone-backend/music",
//   });
//   return result;
// }

async function uploadFile(file) {
  try {
    const result = await ImageKitClient.files.upload({
      file,
      fileName: "music_" + Date.now(),
      folder: "spotify-clone-backend/music",
    });

    return result;
  } catch (err) {
    console.log("ImageKit Error:", err);
    throw err;
  }
}

module.exports = { uploadFile };
