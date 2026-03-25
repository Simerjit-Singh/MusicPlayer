//this file is for if the artist wants to create or add the music and for users it will show 403 forbidden error.

const express = require("express");
const musicController = require("../controllers/music.controller");
const multer = require("multer");
const authMiddleWare = require("../middlewares/auth.middleware");

const router = express.Router();

const upload = multer({
  storage: multer.memoryStorage(),
});

router.post(
  "/upload",
  authMiddleWare.authArtist,
  // upload.single("music"),
  upload.fields([
    { name: "music", maxCount: 1 },
    { name: "image", maxCount: 1 },
  ]),
  musicController.createMusic
);
router.post("/album", authMiddleWare.authArtist, musicController.createAlbum);

router.get("/", authMiddleWare.authUser, musicController.getAllMusic);

router.get("/albums", authMiddleWare.authUser, musicController.getAllAlbums);

router.get(
  "/albums/:albumId",
  authMiddleWare.authUser,
  musicController.getAlbumById
);

module.exports = router;
