import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import multer, { diskStorage } from "multer";
import { extname } from "path";
import User from "../models/User.js";
import auth from "../middleware/auth.js";
import { verifyFirebaseToken } from "../utils/firebaseAdmin.js";

const router = Router();
const { genSalt, hash, compare } = bcrypt;
const { sign } = jwt;

/* ================= FILE UPLOAD ================= */
const storage = diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) =>
    cb(null, "profile-" + Date.now() + extname(file.originalname)),
});
const upload = multer({ storage });

/* ================= REGISTER ================= */
router.post("/register", upload.single("photo"), async (req, res) => {
  try {
    const { name, email, password, phone } = req.body;

    if (!name || !email || !password)
      return res.status(400).json({ msg: "Missing fields" });

    let user = await User.findOne({ email });
    if (user)
      return res.status(400).json({ msg: "User already exists" });

    const salt = await genSalt(10);
    const passwordHash = await hash(password, salt);

    const photoUrl = req.file ? `/${req.file.path}` : "";

    user = new User({ name, email, passwordHash, phone, photoUrl });
    await user.save();

    const token = sign(
      { userId: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({ token, user });
  } catch (err) {
    res.status(500).send("Server error");
  }
});

/* ================= LOGIN ================= */
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email }).select("+passwordHash");
  if (!user) return res.status(400).json({ msg: "Invalid credentials" });

  const isMatch = await compare(password, user.passwordHash);
  if (!isMatch)
    return res.status(400).json({ msg: "Invalid credentials" });

  const token = sign(
    { userId: user._id },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );

  res.json({ token, user });
});

/* ================= FIREBASE OTP VERIFY ================= */
/**
 * Frontend sends Firebase ID token after OTP verification
 */
router.post("/verify-phone", async (req, res) => {
  try {
    const { firebaseToken, phone } = req.body;

    const decoded = await verifyFirebaseToken(firebaseToken);
    if (!decoded.phone_number)
      return res.status(401).json({ msg: "Invalid token" });

    const user = await User.findOne({ phone });
    if (!user) return res.status(404).json({ msg: "User not found" });

    res.json({ msg: "Phone verified" });
  } catch {
    res.status(401).json({ msg: "OTP verification failed" });
  }
});

/* ================= RESET PASSWORD ================= */
router.post("/reset-password", async (req, res) => {
  const { firebaseToken, phone, newPassword } = req.body;

  try {
    await verifyFirebaseToken(firebaseToken);

    const salt = await genSalt(10);
    const passwordHash = await hash(newPassword, salt);

    await User.findOneAndUpdate(
      { phone },
      { passwordHash }
    );

    res.json({ msg: "Password reset successful" });
  } catch {
    res.status(401).json({ msg: "Unauthorized" });
  }
});

/* ================= PROFILE ================= */
router.get("/me", auth, (req, res) => {
  res.json(req.user);
});

router.put("/me", auth, upload.single("photo"), async (req, res) => {
  const update = { ...req.body };
  if (req.file) update.photoUrl = `/${req.file.path}`;

  const user = await User.findByIdAndUpdate(
    req.user._id,
    update,
    { new: true }
  ).select("-passwordHash");

  res.json(user);
});

export default router;
