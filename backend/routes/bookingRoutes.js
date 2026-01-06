import express from "express";
import Booking from "../models/Booking.js";
import protect from "../middleware/authMiddleware.js"; // ✅ correct

const router = express.Router();

/* =========================
   CREATE BOOKING (USER)
========================= */
router.post("/", protect, async (req, res) => {
  try {
    const {
      hotel,
      checkIn,
      checkOut,
      guests,
      totalPrice
    } = req.body;

    if (!hotel || !checkIn || !checkOut || !guests || !totalPrice) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const booking = new Booking({
      user: req.user.id, // from auth middleware
      hotel,
      checkIn,
      checkOut,
      guests,
      totalPrice,
      statusTimeline: [{ status: "booked" }]
    });

    await booking.save();

    res.status(201).json({
      success: true,
      message: "✅ Booking Confirmed",
      booking
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Booking failed",
      error: err.message
    });
  }
});

/* =========================
   GET USER BOOKINGS
========================= */
router.get("/my-bookings", protect, async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user.id })
      .populate("hotel", "name city images")
      .sort({ createdAt: -1 });

    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch bookings" });
  }
});

export default router;
