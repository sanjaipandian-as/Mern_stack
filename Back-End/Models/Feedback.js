import mongoose, { model } from "mongoose";

const feedbackmodel = new mongoose.Schema({
    input: {
        type: String,
        required: true
    }
}, { timestamps: true })

export default mongoose.model("feedback", feedbackmodel);