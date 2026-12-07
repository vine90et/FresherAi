import "dotenv/config";
import express from "express"
import { connectDb } from "./config/db.js";
import roadmapRouter from "./routes/roadmap.route.js";

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 8004;

app.use("/", roadmapRouter)

app.listen(PORT ,()=>{
    console.log(`roadmap-service strted at port ${PORT}`)
    connectDb();
})
