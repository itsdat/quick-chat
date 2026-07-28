import { Request, Response } from "express";
import User from "../models/user.model";
import bcrypt from "bcryptjs";
import { generateToken } from "../libs/utils";
import cloudinary from "../libs/cloudinary";

const UserController = {
  signup: async (req: Request, res: Response): Promise<Response> => {
    const { fullName, email, bio, password } = req.body;

    if (!fullName || !email || !bio || !password) {
      return res
        .status(400)
        .json({ success: false, message: "Missing required fields" });
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 6 characters",
      });
    }

    try {
      const existingUser = await User.findOne({ email });
      if (existingUser) {
        return res
          .status(400)
          .json({ success: false, message: "Account already exists" });
      }

      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);
      const newUser = await User.create({
        fullName,
        email,
        password: hashedPassword,
        bio,
      });

      const token = generateToken(newUser._id);

      const userObj = newUser.toObject();
      delete (userObj as any).password;

      return res.status(201).json({
        success: true,
        message: "Signup successful",
        data: userObj,
        token,
      });
    } catch (error) {
      console.error("Signup error:", error);
      return res.status(500).json({ success: false, message: "Server error" });
    }
  },

  signin: async (req: Request, res: Response): Promise<Response> => {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res
          .status(400)
          .json({ success: false, message: "Missing required fields" });
      }

      const user = await User.findOne({ email });
      if (!user) {
        return res
          .status(400)
          .json({ success: false, message: "Invalid credentials" });
      }

      const isPasswordCorrect = await bcrypt.compare(password, user.password);
      if (!isPasswordCorrect) {
        return res
          .status(400)
          .json({ success: false, message: "Invalid credentials" });
      }

      const token = generateToken(user._id);

      const userObj = user.toObject();
      delete (userObj as any).password;

      return res.status(200).json({
        success: true,
        message: "Signin successful",
        data: userObj,
        token,
      });
    } catch (error) {
      console.error("Signin error:", error);
      return res.status(500).json({ success: false, message: "Server error" });
    }
  },

  checkAuth: (req: Request, res: Response): Response => {
    return res.status(200).json({
      success: true,
      data: req.user,
    });
  },

  updateProfile: async (req: Request, res: Response): Promise<Response> => {
    try {
      const { fullName, bio, profilePic } = req.body;
      const userId = req.user?._id;

      let updateUser;

      if (profilePic) {
        const upload = await cloudinary.uploader.upload(profilePic);
        updateUser = await User.findByIdAndUpdate(
          userId,
          { profilePic: upload.secure_url, bio, fullName },
          { new: true },
        );
      } else {
        updateUser = await User.findByIdAndUpdate(
          userId,
          { bio, fullName },
          { new: true },
        );
      }

      return res.status(200).json({
        success: true,
        data: updateUser,
        message: "Update user successful",
      });
    } catch (error) {
      console.error("Update error:", error);
      return res.status(500).json({ success: false, message: "Server error" });
    }
  },
};

export default UserController;