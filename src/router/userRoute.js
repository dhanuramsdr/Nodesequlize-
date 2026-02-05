import { Router } from "express";
import {
  deleteUser,
  getUserDetails,
  loginUser,
  registerUser,
  updateUser,
} from "../Controller/userController.js";
import { authenticatedToken } from "../utilities/jwtUtility.js";

export const userRouter = Router();

userRouter.route("/register").post(registerUser);
userRouter.route("/login").post(loginUser);
userRouter.route("/userdetails").get(authenticatedToken, getUserDetails);
userRouter.route("/update/:id").put(updateUser);
userRouter.route("/delete/:id").delete(deleteUser);
