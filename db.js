const mongoose = require("mongoose");

async function ConnectDB() {
    if (!process.env.MONGO_URL) {
        throw new Error("MONGO_URL is not defined. Add it to backend/.env");
    }

    mongoose.set("strictQuery", true);

    await mongoose.connect(process.env.MONGO_URL, {
        serverSelectionTimeoutMS: 10000,
        connectTimeoutMS: 10000
    });

    console.log("Database Connected");

    mongoose.connection.on("disconnected", () => {
        console.warn("Database connection lost");
    });

    mongoose.connection.on("error", (error) => {
        console.error("Database error:", error.message);
    });
}

module.exports = ConnectDB;
