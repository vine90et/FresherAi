import express from "express"
import dotenv from "dotenv"
import { connectDb } from "./config/db.js";
import cookieParser from "cookie-parser"
import authRouter from "./routes/auth.route.js";
dotenv.config()

const app = express();
app.use(express.json());
app.use(cookieParser());

const PORT = process.env.PORT || 8001;

app.get("/", (req,res)=>{
    res.send("hello from auth-service");
})

app.use("/", authRouter)


app.listen(PORT ,()=>{
    console.log(`auth-service strted at port ${PORT}`)
    connectDb();
})
