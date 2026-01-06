import express from "express";
import { getHotels } from "../controllers/hotelcontroller.js"; // ✅ CORRECT PATH

const router = express.Router();

router.get("/", getHotels);

export default router;
