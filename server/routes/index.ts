import { Router } from "express";
import userRouter from "./user.route";
import messageRouter from "./message.route";

const mainRouter = Router();

mainRouter.use("/auth", userRouter);
mainRouter.use("/message", messageRouter);

export default mainRouter;
