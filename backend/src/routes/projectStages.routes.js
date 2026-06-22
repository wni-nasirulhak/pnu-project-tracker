import { Router } from "express";

import {
  getProjectStage,
  transitionProjectStage,
  createSubmission,
} from "../controllers/projectStages.controller.js";
import { authRequired } from "../middleware/auth.js";
import { asyncHandler } from "../lib/http.js";

const router = Router();

router.use(authRequired);

router.get("/:id", asyncHandler(getProjectStage));
router.post("/:id/transition", asyncHandler(transitionProjectStage));
router.post("/:id/submissions", asyncHandler(createSubmission));

export default router;
