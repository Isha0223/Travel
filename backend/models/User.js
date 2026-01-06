import { Schema, model } from "mongoose";

const UserSchema = new Schema(
  {
    name: { type: String, required: true },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      index: true,
    },

    passwordHash: {
      type: String,
      required: true,
      select: false,
    },

    phone: String,
    photoUrl: String,

    budgetDefaults: {
      trip: { type: Number, default: 0 },
    },

    role: {
      type: String,
      enum: ["user", "admin", "agent"],
      default: "user",
    },
  },
  { timestamps: true }
);

export default model("User", UserSchema);
