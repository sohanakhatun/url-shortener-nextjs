import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const connectDB = async () => {
    return mongoose.connect(process.env.MONGODB_URI as string);
}

export default connectDB;