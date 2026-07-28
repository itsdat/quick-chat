import express from "express";
import { protectRoute } from "../middlewares/auth.middleware";
import MessageController from "../controllers/message.controller";

const messageRouter = express.Router();

messageRouter.get("/users", protectRoute, MessageController.getUserForSiderbar);
messageRouter.get("/:id", protectRoute, MessageController.getMessage);
messageRouter.put(
  "/mark/:id",
  protectRoute,
  MessageController.markMessageAsSeen,
);
messageRouter.post("/send/:id", protectRoute, MessageController.sendMessage);

export default messageRouter;
