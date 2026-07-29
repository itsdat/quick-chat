import express from "express";
import "dotenv/config";
import cors from "cors";
import http from "http";
import { connectDB } from "./libs/db";
import mainRouter from "./routes";
import { Server } from "socket.io";

// Create Express app & Http server
const app = express();
const server = http.createServer(app);

// Initialize socket.io server
export const io = new Server(server, {
  cors: { origin: "*" },
});

// Store online user
export const userSocketMap: Record<string, string> = {}; // {userId: socketId}

// Socket.io connection hanler
io.on("connection", (socket) => {
  const userId = socket.handshake.query.userId as string;
  console.log("User Connected", userId);

  if (userId) userSocketMap[userId] = socket.id;

  // Emit online user to all connected clients
  io.emit("getOnlineUsers", Object.keys(userSocketMap));

  socket.on("disconnect", () => {
    console.log("User disconnected", userId);
    delete userSocketMap[userId];
    io.emit("getOnlineUsers", Object.keys(userSocketMap));
  });
});

// Middleware setup
app.use(express.json({ limit: "4mb" }));
app.use(cors());

app.use("/api/status", (req, res) => res.send("Server is live"));
app.use("/api/v1", mainRouter);

// Connect to MongoDB
await connectDB();

// if(process.env.NODE_ENV !== 'production'){
//   const PORT = process.env.PORT || 8000;
//   server.listen(PORT, () => console.log(`✅ Server is running on PORT: ${PORT}`));
// }

// // Export server for vercel
// export default server;

const PORT = process.env.PORT || 8000;
server.listen(PORT, () => console.log(`✅ Server is running on PORT: ${PORT}`));
