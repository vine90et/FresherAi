import mongoose from "mongoose";

export const connectDb = async()=>{
    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log("connected to DB")
    } catch (error) {
        console.log("MongoDb error", error)
    }
}