const mongoose = require("mongoose");

const connectToDatabase = async () => {
    try {
        await mongoose.connect("mongodb://localhost:27017/libraryDB");

        console.log("MongoDB Connected");

        mongoose.connection.on("disconnected", () => {
            console.log("MongoDB Disconnected");
        });

        mongoose.connection.on("error", (err) => {
            console.log("MongoDB Error:", err);
        });

    } catch (error) {
        console.log("Connection Failed:", error.message);
    }
};

module.exports = connectToDatabase;