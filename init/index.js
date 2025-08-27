// const mongoose = require("mongoose");
// const initData = require("./data.js");
// const Listing = require("../models/listing.js");

// const MONGO_URL = MONGODB_URI;

// main()
//   .then(() => {
//     console.log("connected to DB");
//   })
//   .catch((err) => {
//     console.log(err);
//   });

// async function main() {
//   await mongoose.connect(MONGO_URL);
// }

// const initDB = async () => {
//   await Listing.deleteMany({});
//   initData.data = initData.data.map((obj) => ({...obj,owner: "65bf87a39b00b6095a998f83"}))
//   await Listing.insertMany(initData.data);
//   console.log("data was initialized");
// };

// initDB();
require("dotenv").config(); // load .env

const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

const MONGO_URL = process.env.MONGODB_URI; // fetch from .env

// Connect to MongoDB
async function main() {
  try {
    await mongoose.connect(MONGO_URL);
    console.log("✅ Connected to MongoDB Atlas");

    await initDB(); // call after successful connection
  } catch (err) {
    console.error("❌ Error connecting to DB:", err);
  }
}

const initDB = async () => {
  try {
    await Listing.deleteMany({});
    console.log("🗑️ Old data deleted");

    // Add default owner ID to all records
    const updatedData = initData.data.map((obj) => ({
      ...obj,
      owner: "65bf87a39b00b6095a998f83", // replace with real user ObjectId
    }));

    await Listing.insertMany(updatedData);
    console.log("✅ Data initialized successfully");
  } catch (err) {
    console.error("❌ Error initializing data:", err);
  }
};

main();
