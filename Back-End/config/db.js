import mongoose from "mongoose";
import dotenv from "dotenv"
dotenv.config()

mongoose.connect(process.env.Mongo_URI)
    .then(()=> console.log("MongoDB connected"))
    .catch((err)=>console.log(err))


export default mongoose
