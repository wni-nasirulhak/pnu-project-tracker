import { Router } from "express";
import multer from "multer";
import path from "node:path";
import fs from "node:fs";

import {
  getProjectStage,
  transitionProjectStage,
  createSubmission,
  addFeedback,
} from "../controllers/projectStages.controller.js";
import { authRequired } from "../middleware/auth.js";
import { asyncHandler } from "../lib/http.js";

const router = Router();

// --- File upload (G2) ---
// Saved to backend/uploads and served at /uploads/<filename> (see app.js).
const uploadDir = path.join(process.cwd(), "uploads");
fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const safe = file.originalname.replace(/[^\w.\-]+/g, "_");
    cb(null, `${Date.now()}-${safe}`);
  },
});
const upload = multer({ storage, limits: { fileSize: 10 * 1024 * 1024 } }); // 10MB

router.use(authRequired);

router.get("/:id", asyncHandler(getProjectStage));
router.post("/:id/transition", asyncHandler(transitionProjectStage));
router.post("/:id/feedback", asyncHandler(addFeedback));
router.post("/:id/submissions", upload.single("file"), asyncHandler(createSubmission));

export default router;
