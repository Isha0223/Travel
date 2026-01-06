import express from "express";
import Hotel from "../models/Hotel.js";

const router = express.Router();

/**
 * POST /api/pricing/calculate
 * Body:
 * {
 *   hotelId,
 *   checkIn,
 *   checkOut,
 *   guests
 * }
 */
router.post("/calculate", async (req, res) => {
  try {
    const { hotelId, checkIn, checkOut, guests = 1 } = req.body;

    if (!hotelId || !checkIn || !checkOut) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const hotel = await Hotel.findById(hotelId);
    if (!hotel) {
      return res.status(404).json({ message: "Hotel not found" });
    }

    const start = new Date(checkIn);
    const end = new Date(checkOut);

    if (end <= start) {
      return res.status(400).json({ message: "Invalid date range" });
    }

    const nights = Math.ceil(
      (end - start) / (1000 * 60 * 60 * 24)
    );

    const basePrice = nights * hotel.pricePerNight;
    const gstRate = 0.12; // 12% GST
    const gst = basePrice * gstRate;

    const total = basePrice + gst;

    res.json({
      hotelId,
      nights,
      pricePerNight: hotel.pricePerNight,
      basePrice,
      gst,
      total,
      currency: "INR"
    });
  } catch (error) {
    console.error("Pricing error:", error.message);
    res.status(500).json({ message: "Pricing calculation failed" });
  }
});

export default router;
