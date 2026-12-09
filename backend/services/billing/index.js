import "dotenv/config";
import express from "express"
import { connectDb } from "./configs/db.js";
import billingRouter from "./routes/billing.route.js";

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 8005;

app.get("/",(req,res)=>{
    res.send("hello from billling service vineet")
})

app.use("/", billingRouter);

app.listen(PORT ,()=>{
    console.log(`billing-service strted at port ${PORT}`)
    connectDb();
})
