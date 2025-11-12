import { Request, Response, NextFunction } from "express";
import * as admin from "firebase-admin";

export const verifyToken = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const header = req.headers.authorization;
    if (!header || !header.startsWith("Bearer ")) {
      return res.status(401).json({ error: "Missing or invalid token" });
    }

    const token = header.split(" ")[1];
    const decoded = await admin.auth().verifyIdToken(token);
    (req as any).user = decoded;  // attach user info to request
    next();
  } catch (err) {
    console.error("Auth middleware error:", err);
    res.status(403).json({ error: "Unauthorized" });
  }
};
