import express from "express"
import dotenv from "dotenv"
dotenv.config()
import proxy from "express-http-proxy";
import cors from "cors"
import morgan from "morgan";
import cookieParser from "cookie-parser";
import { isAuth } from "./middleware/isAuth.js";
import { getCurrentUser } from "./Controller/userController.js";
import { proxyWithHeaders } from "./utils/proxyWithHeaders.js"

const app = express();
app.use(express.json());

app.use(cors({
<<<<<<< HEAD
    origin: process.env.FRONTEND_URL,
=======
    origin:  process.env.CLIENT_URL || "http://localhost:5173",
>>>>>>> 5b561e6e2d7f87a8d144cf93e37f342b710405a8
    credentials: true
}))

app.use(morgan("dev"))
app.use(cookieParser()) 

const PORT = process.env.PORT || 8000;

app.get("/", (req,res)=>{
    res.send("hello from gateway");
})

app.use("/api/auth", proxy(process.env.AUTH_SERVICE_URL))
app.use("/api/resume",isAuth, proxyWithHeaders(process.env.RESUME_SERVICE_URL))
app.use("/api/interview",isAuth, proxyWithHeaders(process.env.INTERVIEW_SERVICE_URL))
app.get("/api/me", isAuth, getCurrentUser)
app.use("/api/roadmap", isAuth, proxyWithHeaders(process.env.ROADMAP_SERVICE_URL))
app.use("/api/billing", isAuth, proxyWithHeaders(process.env.BILLING_SERVICE_URL))


app.listen(PORT ,()=>{
    console.log(`gateway strted at port ${PORT}`)
})
