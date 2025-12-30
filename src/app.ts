import express from "express";
import xapiRoutes from "./routes/xapi.routes";
import { apiKeyMiddleware } from "./middleware/apikey.middleware";

const app = express();

app.use(express.json());

// 🔐 Apply API key to ALL xAPI endpoints
app.use("/api/xapi", apiKeyMiddleware, xapiRoutes);

// Health endpoints (no api-key required)
app.get("/health", (_, res) => {
  res.json({ status: "UP", time: new Date().toISOString() });
});

export default app;
