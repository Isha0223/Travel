import User from "../models/User.js";
import bcrypt from "bcryptjs";

export const resetPassword = async (req, res) => {
  try {
    const { firebaseToken, phone, password } = req.body;

    await verifyFirebaseToken(firebaseToken);

    const hashed = await bcrypt.hash(password, 10);

    await User.findOneAndUpdate(
      { phone },
      { passwordHash: hashed }
    );

    res.json({ message: "Password reset successful" });
  } catch {
    res.status(401).json({ message: "OTP verification failed" });
  }
};
