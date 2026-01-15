

import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";

import authRoutes from "./routes/authRoutes.js";

import { authMiddleware } from "./middleware/authMiddleware.js";

dotenv.config();

const app = express();

// Middleware
app.use(express.json());


app.use(cors());


app.use("/api/auth", authRoutes);





// Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB is connected successfully!");
  })
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err);
  });



// Routes
app.get("/", (req, res) => {
  res.send("API is running...");
});

// ✅ Test route
app.get("/api/test", (req, res) => {
  res.json({ message: "Backend API is working 🚀" });
});


app.get("/api/protected", authMiddleware, (req, res) => {
  res.json({ message: "You have access ✅", userId: req.user });
});


// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
