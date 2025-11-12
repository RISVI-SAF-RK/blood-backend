import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import './config/firebase';
import authRoutes from "./routes/auth.routes";
import secureRoutes from "./routes/secure.routes";


const app = express();
app.use(helmet());
app.use(cors());
app.use(express.json());

// health check
app.get('/api/v1/health', (_req, res) => {
  res.json({ ok: true, message: 'Backend is working!', time: new Date().toISOString() });
});

// 👇 register auth routes here
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/secure", secureRoutes);

const port = process.env.PORT || 8080;
app.listen(port, () => console.log(`✅ Server running at http://localhost:${port}`));
