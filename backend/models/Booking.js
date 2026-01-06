import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    hotel: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Hotel",
      required: true
    },
    checkIn: Date,
    checkOut: Date,
    guests: Number,
    totalPrice: Number,
    status: {
      type: String,
      enum: ["booked", "cancelled", "refunded"],
      default: "booked"
    },
    refundAmount: {
      type: Number,
      default: 0
    },
    statusTimeline: [
      {
        status: String,
        date: { type: Date, default: Date.now }
      }
    ]
  },
  { timestamps: true }
);

export default mongoose.model("Booking", bookingSchema);
