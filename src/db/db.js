const mongoose = require("mongoose");

async function connectDB() {
    // We are simplifying the string to the bare essentials Atlas needs
    const dbUri = process.env.MONGO_URI;

    try {
        console.log("Attempting to connect to MongoDB...");
        await mongoose.connect(dbUri, {
            // These options help Mongoose handle the connection more robustly
            serverSelectionTimeoutMS: 5000,
            socketTimeoutMS: 45000,
        });
        console.log("DB Connected Successfully!");
    } catch (err) {
        console.error("Database connection error details:");
        console.error("Message:", err.message);
        console.error("Reason:", err.reason);
    }
}

module.exports = connectDB;


