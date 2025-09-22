import { Router } from "express";
import Meme from "../models/Meme.js";

const router = Router();

// GET /memes?userId=&page=&limit=
router.get("/", async (req, res) => {
  try {
    const { userId } = req.query;
    const limit = Math.min(parseInt(req.query.limit || "25", 10), 50);
    const page = Math.max(parseInt(req.query.page || "1", 10), 1);
    const skip = (page - 1) * limit;

    const filter = userId ? { userId } : {};
    const [items, total] = await Promise.all([
      Meme.find(filter).sort({ timestamp: -1 }).skip(skip).limit(limit).lean(),
      Meme.countDocuments(filter)
    ]);

    res.json({ items, page, limit, total, hasMore: skip + items.length < total });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /memes
router.post("/", async (req, res) => {
  try {
    const { userId, imageUrl, caption, lat, lng } = req.body;
    if (!userId || !imageUrl) {
      return res.status(400).json({ error: "userId and imageUrl are required" });
    }
    if (lat !== undefined && typeof lat !== "number") {
      return res.status(400).json({ error: "lat must be a number" });
    }
    if (lng !== undefined && typeof lng !== "number") {
      return res.status(400).json({ error: "lng must be a number" });
    }

    const meme = new Meme({ userId, imageUrl, caption, lat, lng });
    const saved = await meme.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

export default router;
