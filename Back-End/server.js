import express from "express"
import "./config/db.js"
import feedback from "./Routes/Feedback.js"
import cors from "cors"
import dotenv from "dotenv"
dotenv.config()

const app = express()
app.use(express.json())
app.use(cors())

app.use("/api", feedback)

app.listen(process.env.PORT, () => {
    console.log(`server is runnin on ${process.env.PORT}`)
})