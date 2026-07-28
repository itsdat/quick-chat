import { Request, Response } from "express";
import User from "../models/user.model";
import Message from "../models/message.model";
import cloudinary from "../libs/cloudinary";
import { io, userSocketMap } from "../main";

const MessageController = {
  getUserForSiderbar: async (
    req: Request,
    res: Response,
  ): Promise<Response> => {
    try {
      const userId = req.user?._id;

      const filteredUser = await User.find({ _id: { $ne: userId } }).select(
        "-password",
      );

      const unseenMessages: Record<string, number> = {};

      const promises = filteredUser.map(async (user) => {
        const messages = await Message.find({
          senderId: user._id,
          receiverId: userId,
          seen: false,
        });

        if (messages.length > 0) {
          unseenMessages[user._id.toString()] = messages.length;
        }
      });

      await Promise.all(promises);

      return res.status(200).json({
        success: true,
        message: "Get sidebar users successful",
        data: filteredUser,
        unseenMessages,
      });
    } catch (error) {
      console.error("Error:", error);
      return res.status(500).json({ success: false, message: "Server error" });
    }
  },

  getMessage: async (req: Request, res: Response): Promise<Response> => {
    try {
      const { id: selectedUserId } = req.params;
      const myId = req.user?._id;
      const messasge = await Message.find({
        $or: [
          {
            senderId: myId,
            receiverId: selectedUserId,
          },
          {
            senderId: selectedUserId,
            receiverId: myId,
          },
        ],
      });

      await Message.updateMany(
        {
          senderId: selectedUserId,
          receiverId: myId,
        },
        { seen: true },
      );

      return res.status(200).json({
        success: true,
        data: messasge,
      });
    } catch (error) {
      console.error("Error:", error);
      return res.status(500).json({ success: false, message: "Server error" });
    }
  },

  markMessageAsSeen: async (req: Request, res: Response): Promise<Response> => {
    try {
      const { id } = req.params;
      await Message.findByIdAndUpdate(id, { seen: true });
      return res.status(200).json({
        success: true,
      });
    } catch (error) {
      console.error("Error:", error);
      return res.status(500).json({ success: false, message: "Server error" });
    }
  },

  sendMessage: async (req: Request, res: Response): Promise<Response> => {
    try {
      const { text, image } = req.body;
      const receiverId = req.params.id as string;
      const senderId = req.user?._id;

      let imageUrl;
      if (image) {
        const uploadRes = await cloudinary.uploader.upload(image);
        imageUrl = uploadRes.secure_url;
      }

      const newMessage = await Message.create({
        senderId,
        receiverId,
        text,
        image: imageUrl,
      });

      const receiverSocketId = userSocketMap[receiverId];
      if (receiverSocketId) {
        io.to(receiverSocketId).emit("newMessage", newMessage);
      }

      return res.status(201).json({
        success: true,
        data: newMessage,
      });
    } catch (error) {
      console.error("Error:", error);
      return res.status(500).json({ success: false, message: "Server error" });
    }
  },
};

export default MessageController;
