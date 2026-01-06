import mongoose from "mongoose";

/* ===== ROOM SCHEMA ===== */
const roomSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },
    price: {
      type: Number,
      required: true
    },
    images: {
      type: [String], // Cloudinary URLs
      default: []
    },
    maxGuests: {
      type: Number,
      default: 2
    }
  },
  { _id: false } // rooms don't need separate IDs
);

/* ===== HOTEL SCHEMA ===== */
const hotelSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    city: {
      type: String,
      required: true,
      index: true
    },
    type: {
      type: String,
      enum: ["hotel", "homestay", "resort", "villa"],
      required: true
    },
    rating: {
      type: Number,
      min: 0,
      max: 5,
      default: 4
    },
    price: {
      type: Number, // starting price (lowest room)
      required: true
    },
    images: {
      type: [String], // hotel images (Cloudinary)
      default: []
    },
    rooms: {
      type: [roomSchema],
      default: []
    },
    isActive: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true } // createdAt, updatedAt
);

export default mongoose.model("Hotel", hotelSchema);
