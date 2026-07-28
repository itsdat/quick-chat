import express from "express";
import UserController from "../controllers/user.controller";
import { protectRoute } from "../middlewares/auth.middleware";

const userRouter = express.Router();

userRouter.post("/signup", UserController.signup);
userRouter.post("/signin", UserController.signin);
userRouter.get("/check", protectRoute, UserController.checkAuth);
userRouter.put("/update-profile", protectRoute, UserController.updateProfile);

export default userRouter;
