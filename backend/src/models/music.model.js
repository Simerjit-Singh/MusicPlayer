const mongoose = require("mongoose");

const musicSchema = new mongoose.Schema({
  uri: {
    type: String,
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  //id and details of the artist who made this particular music
  artist: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "user", //reference to the userschema as the details would be fetched from here
  },
  coverImage: String,
});

const musicModel = mongoose.model("music", musicSchema);

module.exports = musicModel;
