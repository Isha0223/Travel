import express from "express";
import {
  getAllBookings,
  updateBookingStatus
} from "../controllers/adminController.js";
import protect from "../middleware/authMiddleware.js";
import adminOnly from "../middleware/adminMiddleware.js";

const router = express.Router();

// GET all bookings (ADMIN ONLY)
router.get("/", protect, adminOnly, getAllBookings);

// UPDATE booking status (ADMIN ONLY)
router.put("/:id/status", protect, adminOnly, updateBookingStatus);

export default router;
