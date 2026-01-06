import express from "express";

const router = express.Router();

/* TEST UPLOAD ROUTE */
router.post("/", (req, res) => {
  res.json({ message: "Upload route working ✅" });
});

export default router;
