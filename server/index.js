import authRoutes from "./routes/auth.js";
import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import ticketRoutes from "./routes/tickets.js";
import logRoutes from "./routes/logs.js";


dotenv.config();
const app = express();
app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/tickets", ticketRoutes);
app.use("/api/logs", logRoutes);

// Temporary test route
app.get("/api/test", (req, res) => {
  res.json({ message: "✅ Backend is working!" });
});

mongoose.connect(process.env.MONGO_URI)
  .then(() => app.listen(process.env.PORT, () => console.log(`✅ Server running on port ${process.env.PORT}`)))
  .catch(err => console.log("❌ MongoDB connection error:", err));
