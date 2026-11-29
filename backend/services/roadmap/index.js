import "dotenv/config";
import express from "express"
import { connectDb } from "./config/db.js";

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 8004;

app.get("/api/roadmap", (req,res)=>{
    res.send("hello from Roadmap-service");
})


// app.use("/", interviewRouter)


app.listen(PORT ,()=>{
    console.log(`roadmap-service strted at port ${PORT}`)
    connectDb();
})
