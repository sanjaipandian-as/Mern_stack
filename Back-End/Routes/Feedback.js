import express from "express"
const feedback= express.Router();

import { createfeedback,getfeedback } from "../Controllers/Feedback.js ";

feedback.post("/feedbackpost",createfeedback);
feedback.get("/feedbackget",getfeedback);

export default feedback

