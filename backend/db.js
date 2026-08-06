require("dotenv").config();

const mongoose = require("mongoose");
const dns = require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);
// Reads from backend/.env — falls back to a sensible local default
// if MONGO_URI isn't set, so the app still runs against a local Mongo.
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/gondiaTourismDB";

const connectDB = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("MongoDB connected");
  } catch (err) {
    console.error("MongoDB connection error:", err.message);
    console.error(
      "Make sure your local MongoDB server is running, or update MONGO_URI in backend/.env"
    );
    process.exit(1);
  }
};

module.exports = connectDB;
