import express from "express";
import Destination from "../models/Destination.js";

const router = express.Router();

/* GET ALL DESTINATIONS */
router.get("/", async (req, res) => {
  try {
    const destinations = await Destination.find()
      .sort({ createdAt: -1 })
      .limit(12);

    res.json(destinations);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
