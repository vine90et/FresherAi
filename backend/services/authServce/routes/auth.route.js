import express from "express"
import { addCoin, GoogleAuth, logout, useCoins } from "../controller/auth.controller.js";

const authRouter = express.Router();

authRouter.post("/login", GoogleAuth);
authRouter.get("/logout", logout);
authRouter.post("/use-coin", useCoins)
authRouter.post("/add-coins", addCoin)

export default authRouter;