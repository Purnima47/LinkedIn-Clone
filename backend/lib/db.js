import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

export const connectDB = async () => {
    try {
        const MONGODB_URL = process.env.MONGODB_URL;
        const conn = await mongoose.connect(MONGODB_URL);
        console.log(`MongoDb connected at ${conn.connection.host}`);

    } catch (error) {
        console.log(`Error connecting to mongoDB ${error.message}`);
        process.exit(1);
    }
}