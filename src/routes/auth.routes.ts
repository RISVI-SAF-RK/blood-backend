import { Router } from "express";
import * as admin from "firebase-admin";
import { initializeApp } from "firebase/app";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";

const router = Router();

/* --- Firebase client config (from Firebase console > Project Settings > Web App) --- */
const firebaseConfig = {
  apiKey: "AIzaSyCCRwlpun5JxADTxFCh-_zNpQYMRhpDkOU",
  authDomain: "blood-donation-system-ee76e.firebaseapp.com",
  databaseURL: "https://blood-donation-system-ee76e-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "blood-donation-system-ee76e",
  storageBucket: "blood-donation-system-ee76e.firebasestorage.app",
  messagingSenderId: "204892162533",
  appId: "1:204892162533:web:925d0c52b57a3475cd870c",
};

const appClient = initializeApp(firebaseConfig);
const authClient = getAuth(appClient);

/* === SIGNUP === */
router.post("/signup", async (req, res) => {
  const { email, password, name, role } = req.body;
  if (!email || !password)
    return res.status(400).json({ error: "Email and password required" });

  try {
    const userCredential = await createUserWithEmailAndPassword(
      authClient,
      email,
      password
    );

    const userId = userCredential.user.uid;

    // store extra info in Realtime DB
    await admin.database().ref(`users/${userId}`).set({
      name,
      role,
      email,
      createdAt: Date.now(),
    });

    return res.status(201).json({ uid: userId, email });
  } catch (err) {
    console.error("Signup error:", err);
    return res.status(500).json({ error: (err as Error).message });
  }
});

/* === LOGIN === */
router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password)
    return res.status(400).json({ error: "Email and password required" });

  try {
    const userCred = await signInWithEmailAndPassword(
      authClient,
      email,
      password
    );
    const token = await userCred.user.getIdToken();

    res.json({ uid: userCred.user.uid, token });
  } catch (err) {
    console.error("Login error:", err);
    res.status(401).json({ error: "Invalid email or password" });
  }
});

export default router;
