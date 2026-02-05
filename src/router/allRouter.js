import express from "express";
import { userRouter } from "./userRoute.js";

export const allRouter = express();

allRouter.use("/user", userRouter);
