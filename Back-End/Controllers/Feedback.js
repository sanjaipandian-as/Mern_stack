import express from "express"
import Feedback from "../Models/Feedback.js"


export const createfeedback = async (req,res)=>{
    try {
        const createfeedbacks= await Feedback.create(req.body);
        res.status(200).json({message: "feed back created succesfully",createfeedbacks})
    } catch (error) {
        res.status(500).json({message:error.message})
    }
};

export const getfeedback = async(req,res)=>{
    try {
        const getfeedback = await Feedback.find();
        res.status(200).json({message:"Feedbacks",getfeedback})
    } catch (error) {
        res.status(500).json({message:error.message})
    }
}


