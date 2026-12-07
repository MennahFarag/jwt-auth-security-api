import cors from "cors";
import express from "express";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import authRoutes from "./routes/auth.routes";

const app = express();

app.use(helmet()); // security headers
app.use(
  cors({
    origin: "http://localhost:4200",
    methods: ["GET", "POST"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);
app.use(rateLimit({ windowMs: 15 * 60 * 1000, limit: 100 })); // basic rate limiting
app.use(express.json());
app.use("/api", authRoutes);

export default app;
