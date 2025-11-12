import { Router } from "express";
import { db } from "../config/firebase";

const r = Router();

r.post("/", async (req, res) => {
  console.log("➡️  POST /test received", req.body);
  try {
    const ref = db.ref("tests").push();
    const data = {
      id: ref.key,
      message: req.body.message || "Hello Firebase!",
      at: Date.now(),
    };
    console.log("Writing to Firebase...");
    await ref.set(data);
    console.log("✅  Firebase write done");
    return res.status(201).json({ saved: data });
  } catch (err) {
    console.error("❌ POST /test error:", err);
    return res.status(500).json({
      error: "Server error",
      details: (err as Error).message,
    });
  }
});

r.get("/", async (_req, res) => {
  console.log("➡️  GET /test received");
  try {
    const snap = await db.ref("tests").get();
    return res.json(snap.val() || {});
  } catch (err) {
    console.error("❌ GET /test error:", err);
    return res.status(500).json({
      error: "Server error",
      details: (err as Error).message,
    });
  }
});

export default r;
