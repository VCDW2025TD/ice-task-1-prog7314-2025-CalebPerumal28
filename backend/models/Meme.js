import mongoose from "mongoose";

const MemeSchema = new mongoose.Schema({
  userId: { type: String, required: true, index: true },
  imageUrl: { type: String, required: true },
  caption: { type: String },
  lat: { type: Number, min: -90, max: 90 },
  lng: { type: Number, min: -180, max: 180 },
  timestamp: { type: Date, default: Date.now, index: true }
});

export default mongoose.model("Meme", MemeSchema);
