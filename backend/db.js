import mongoose from "mongoose";

export const connectDB = async () => {
    try {
        console.log("Connecting to MongoDB...");

        console.log(
            "Mongo URI inside db.js:",
            process.env.MONGO_URI ? "FOUND" : "NOT FOUND"
        );

        const uri = process.env.MONGO_URI;

        if (!uri) {
            throw new Error("MONGO_URI is missing inside db.js");
        }

        await mongoose.connect(uri);

        console.log("MongoDB Connected Successfully!");
    } catch (error) {
        console.error("MongoDB Connection Error:", error.message);
        process.exit(1);
    }
};