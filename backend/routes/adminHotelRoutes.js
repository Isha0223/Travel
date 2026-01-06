import express from "express";
import Hotel from "../models/Hotel.js";
import upload from "../middleware/upload.js";
import protect from "../middleware/authMiddleware.js";
import adminOnly from "../middleware/adminMiddleware.js";

const router = express.Router();

/* =========================
   ADD HOTEL (ADMIN)
========================= */
router.post(
  "/add-hotel",
  protect,
  adminOnly,
  upload.array("images", 20), // 👈 one-click multi upload
  async (req, res) => {
    try {
      const imageUrls = req.files?.map(file => file.path) || [];

      const {
        name,
        city,
        price,
        rating,
        type
      } = req.body;

      if (!name || !city || !price || !type) {
        return res.status(400).json({ message: "Missing required fields" });
      }

      const hotel = new Hotel({
        name,
        city,
        price,
        rating,
        type,
        images: imageUrls
      });

      await hotel.save();

      res.status(201).json({
        success: true,
        hotel
      });
    } catch (err) {
      res.status(500).json({
        success: false,
        message: err.message
      });
    }
  }
);

/* =========================
   UPDATE HOTEL (ADMIN)
========================= */
router.put(
  "/:id",
  protect,
  adminOnly,
  upload.array("images", 20),
  async (req, res) => {
    try {
      const imageUrls = req.files?.map(file => file.path);

      const updatedHotel = await Hotel.findByIdAndUpdate(
        req.params.id,
        {
          ...req.body,
          ...(imageUrls?.length && { images: imageUrls })
        },
        { new: true }
      );

      if (!updatedHotel) {
        return res.status(404).json({ message: "Hotel not found" });
      }

      res.json({
        success: true,
        hotel: updatedHotel
      });
    } catch (err) {
      res.status(500).json({
        success: false,
        message: err.message
      });
    }
  }
);

/* =========================
   DELETE HOTEL (ADMIN)
========================= */
router.delete(
  "/:id",
  protect,
  adminOnly,
  async (req, res) => {
    try {
      const deleted = await Hotel.findByIdAndDelete(req.params.id);

      if (!deleted) {
        return res.status(404).json({ message: "Hotel not found" });
      }

      res.json({
        success: true,
        message: "Hotel deleted successfully"
      });
    } catch (err) {
      res.status(500).json({
        success: false,
        message: err.message
      });
    }
  }
);

export default router;
