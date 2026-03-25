const mongoose = require("mongoose");

async function connectDB() {
  await mongoose.connect(process.env.MONGO_URI);
  try {
    console.log("Connected to DB");
  } catch (err) {
    console.log("Database connection error", err);
  }
}

module.exports = connectDB;
