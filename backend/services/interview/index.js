import "dotenv/config";
import express from "express"
import { connectDb } from "./config/db.js";
import interviewRouter from "./routes/interview.route.js";

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 8003;

app.get("/", (req,res)=>{
    res.send("hello from Interview-service");
})


app.use("/", interviewRouter)


app.listen(PORT ,()=>{
    console.log(`Interview-service strted at port ${PORT}`)
    connectDb();
})
