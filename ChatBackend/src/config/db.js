import { config } from "./config";
import mongoose from "mongoose";


export const connectDB = async () => {
    try {
        mongoose.connect(config.MONGO_URI);
        console.log("DataBase Connected Successfuly✅");

    } catch (error) {
        console.log("DataBase Connection Failed❌");
        console.error(error);


    }
}