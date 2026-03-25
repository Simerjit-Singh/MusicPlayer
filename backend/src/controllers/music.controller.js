const musicModel = require("../models/music.model");
const albumModel = require("../models/album.model");
const jwt = require("jsonwebtoken");
const { uploadFile } = require("../services/storage.service");

// async function createMusic(req, res) {
//   const { title } = req.body;
//   const file = req.file;

//   const result = await uploadFile(file.buffer.toString("base64"));

//   const music = await musicModel.create({
//     uri: result.url,
//     title,
//     artist: req.user.id,
//   });

//   res.status(201).json({
//     message: "Music created successfully",
//     music: {
//       id: music._id,
//       uri: music.uri,
//       title: music.title,
//       artist: music.artist,
//     },
//   });
// }

async function createMusic(req, res) {
  try {
    const { title } = req.body;

    console.log("FILES:", req.files);

    if (!req.files || !req.files.music) {
      return res.status(400).json({
        message: "Music file not received",
      });
    }

    const musicFile = req.files["music"][0];
    const imageFile = req.files["image"]?.[0];

    const musicUpload = await uploadFile(musicFile.buffer.toString("base64"));

    let imageUrl = "";

    if (imageFile) {
      const imageUpload = await uploadFile(imageFile.buffer.toString("base64"));
      imageUrl = imageUpload.url;
    }

    const music = await musicModel.create({
      uri: musicUpload.url,
      title,
      artist: req.user.id,
      coverImage: imageUrl,
    });

    res.status(201).json({
      message: "Music created successfully",
      music,
    });
  } catch (err) {
    console.log("ERROR:", err);
    res.status(500).json({
      message: "Upload failed",
    });
  }
}

//in both the controllers there is redundancy in codes so in this case middlewares are used.

async function createAlbum(req, res) {
  const { title, musics } = req.body;

  const album = await albumModel.create({
    title,
    artist: req.user.id,
    musics: musics,
  });

  res.status(201).json({
    message: "Album created successfully",
    album: {
      id: album._id,
      title: album.title,
      artist: album.artist,
      musics: album.musics,
    },
  });
}

async function getAllMusic(req, res) {
  const musics = await musicModel
    .find()
    // .limit(2)
    .populate("artist", "username email");

  res.status(200).json({
    message: "Musics fetched successfully",
    musics: musics,
  });
}

async function getAllAlbums(req, res) {
  const albums = await albumModel
    .find()
    .select("title artist")
    .populate("artist", "username email");

  res.status(200).json({
    message: "Albums fetched successfully",
    albums: albums,
  });
}

async function getAlbumById(req, res) {
  const albumId = req.params.albumId;
  const album = await albumModel
    .findById(albumId)
    .populate("artist", "username email")
    .populate("musics");

  return res.status(200).json({
    message: "Album fetched successfully",
    album: album,
  });
}

module.exports = {
  createMusic,
  createAlbum,
  getAllMusic,
  getAllAlbums,
  getAlbumById,
};
