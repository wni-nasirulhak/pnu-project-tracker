import express from "express";
import cors from "cors";

import { errorHandler } from "./lib/http.js";
import authRoutes from "./routes/auth.routes.js";
import projectRoutes from "./routes/projects.routes.js";
import stageRoutes from "./routes/stages.routes.js";
import projectStageRoutes from "./routes/projectStages.routes.js";

export function createApp() {
  const app = express();

  const origins = (process.env.CORS_ORIGIN || "http://localhost:5173")
    .split(",")
    .map((o) => o.trim());

  app.use(cors({ origin: origins }));
  app.use(express.json());

  app.get("/api/health", (req, res) => res.json({ status: "ok" }));

  app.use("/api/auth", authRoutes);
  app.use("/api/projects", projectRoutes);
  app.use("/api/stages", stageRoutes);
  app.use("/api/project-stages", projectStageRoutes);

  // 404 for unknown API routes
  app.use("/api", (req, res) => res.status(404).json({ error: "Not found" }));

  app.use(errorHandler);

  return app;
}
