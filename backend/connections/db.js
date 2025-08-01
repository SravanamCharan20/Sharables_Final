import mongoose from "mongoose";
import dotenv from 'dotenv';

dotenv.config();


export const MongoDB = async() => {
    try{
        await mongoose.connect(process.env.MONGODB_URL);
        console.log("MongoDB Connected");
    }
    catch(err){
        console.error('❌ MongoDB connection error:', err);
    } 
}



