import { Schema, model } from "mongoose";

const DestinationSchema = new Schema(
  {
    name: { type: String, required: true },
    country: { type: String, required: true },

    description: String,

    images: [String], // URLs or /public paths

    lat: Number,
    lng: Number,

    tags: [String],

    // ✅ REQUIRED FOR HOME PAGE
    price: {
      type: Number,
      default: 5000,
    },
  },
  { timestamps: true }
);

export default model("Destination", DestinationSchema);
