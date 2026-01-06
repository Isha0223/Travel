import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";

// ===== ROUTES =====
import uploadRoutes from "./routes/uploadRoute.js";
import adminAuthRoutes from "./routes/adminauthRoutes.js";
import pricingRoutes from "./routes/pricing.js";
import destinationRoutes from "./routes/destination.js";
import hotelRoutes from "./routes/hotelRoutes.js";
import bookingRoutes from "./routes/bookingRoutes.js";
import adminHotelRoutes from "./routes/adminHotelRoutes.js";

dotenv.config();

// ===== CONNECT DATABASE =====
connectDB();

const app = express();

/* ===== MIDDLEWARES ===== */
app.use(cors());
app.use(express.json());

/* ===== ROUTES ===== */
app.use("/api/upload", uploadRoutes);           // cloud uploads
app.use("/api/admin/auth", adminAuthRoutes);
app.use("/api/pricing", pricingRoutes);         // pricing logic
app.use("/api/destinations", destinationRoutes);// destinations CRUD
app.use("/api/hotels", hotelRoutes);             // USER hotels
app.use("/api/book", bookingRoutes);             // USER bookings
app.use("/api/admin/hotels", adminHotelRoutes);  // ADMIN hotels

/* ===== HEALTH CHECK ===== */
app.get("/", (req, res) => {
  res.send("API running successfully 🚀");
});

/* ===== SERVER ===== */
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
