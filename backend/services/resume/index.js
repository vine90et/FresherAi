import "dotenv/config";
import express from "express"
import { connectDb } from "./config/db.js";
import resumeRouter from "./routes/resume.route.js";

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 8001;

app.get("/", (req,res)=>{
    res.send("hello from Resume-service");
})

app.use("/", resumeRouter);


app.listen(PORT ,()=>{
    console.log(`Resume-service strted at port ${PORT}`)
    connectDb()
})
