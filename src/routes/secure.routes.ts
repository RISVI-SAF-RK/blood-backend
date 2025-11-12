import { Router } from "express";
import { verifyToken } from "../middleware/auth.middleware";

const r = Router();

r.get("/test", verifyToken, (req, res) => {
  const user = (req as any).user;
  res.json({ message: `Hello ${user.email}, you are verified!` });
});

export default r;
