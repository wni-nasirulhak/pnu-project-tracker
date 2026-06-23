import path from "node:path";
import fs from "node:fs";

import express from "express";
import cors from "cors";

import { errorHandler } from "./lib/http.js";
import authRoutes from "./routes/auth.routes.js";
import projectRoutes from "./routes/projects.routes.js";
import stageRoutes from "./routes/stages.routes.js";
import projectStageRoutes from "./routes/projectStages.routes.js";
import notificationRoutes from "./routes/notifications.routes.js";
import reportRoutes from "./routes/reports.routes.js";
import adminRoutes from "./routes/admin.routes.js";

export function createApp() {
  const app = express();

  const origins = (process.env.CORS_ORIGIN || "http://localhost:5173")
    .split(",")
    .map((o) => o.trim());

  app.use(cors({ origin: origins }));
  app.use(express.json());

  // Uploaded files (G2) — served at /uploads/<filename>
  app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

  app.get("/api/health", (req, res) => res.json({ status: "ok" }));

  app.use("/api/auth", authRoutes);
  app.use("/api/projects", projectRoutes);
  app.use("/api/stages", stageRoutes);
  app.use("/api/project-stages", projectStageRoutes);
  app.use("/api/notifications", notificationRoutes);
  app.use("/api/reports", reportRoutes);
  app.use("/api/admin", adminRoutes);

  // 404 for unknown API routes
  app.use("/api", (req, res) => res.status(404).json({ error: "Not found" }));

  // --- Serve the built frontend (production / single-image deploy) ---
  // Single image copies the Vite build into ./public; in a local prod test it
  // falls back to ../frontend/dist. SPA fallback sends index.html for app routes.
  const distDir =
    process.env.FRONTEND_DIST ||
    (fs.existsSync(path.join(process.cwd(), "public"))
      ? path.join(process.cwd(), "public")
      : path.join(process.cwd(), "..", "frontend", "dist"));

  if (fs.existsSync(distDir)) {
    app.use(express.static(distDir));
    app.get(/^(?!\/(api|uploads)).*/, (req, res) => {
      res.sendFile(path.join(distDir, "index.html"));
    });
  }

  app.use(errorHandler);

  return app;
}
