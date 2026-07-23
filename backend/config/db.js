const mongoose = require("mongoose");

async function connectDB() {
    try {
        await mongoose.connect("mongodb://mongodb:27017/studentdb");

        console.log("✅ MongoDB Connected");
    } catch (error) {
        console.log("❌ MongoDB Connection Failed");
        console.log(error);

        process.exit(1);
    }
}

module.exports = connectDB;