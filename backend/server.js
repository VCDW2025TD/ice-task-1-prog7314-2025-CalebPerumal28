import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import "dotenv/config";
import memesRouter from "./routes/memes.js";

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Health check
app.get("/", (_req, res) => {
  res.send("🎉 MemeStream API is running!");
});

// Routes
app.use("/memes", memesRouter);

// DB connect + start server
const { MONGO_URI, PORT = 5000 } = process.env;

if (!MONGO_URI) {
  console.error("❌ MONGO_URI is missing in .env");
  process.exit(1);
}

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("✅ Connected to MongoDB");
    app.listen(PORT, () => console.log(`✅ Server listening on http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error("❌ MongoDB connection failed:", err.message);
    process.exit(1);
  });
