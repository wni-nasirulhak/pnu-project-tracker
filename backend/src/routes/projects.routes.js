import { Router } from "express";

import {
  listProjects,
  getProject,
  createProject,
  updateProject,
  deleteProject,
  listProjectStages,
} from "../controllers/projects.controller.js";
import { authRequired, requireRole } from "../middleware/auth.js";
import { asyncHandler } from "../lib/http.js";
import { ROLES } from "../constants.js";

const router = Router();

router.use(authRequired);

router.get("/", asyncHandler(listProjects));
router.post("/", requireRole(ROLES.ADVISOR, ROLES.ADMIN), asyncHandler(createProject));
router.get("/:id", asyncHandler(getProject));
router.patch("/:id", asyncHandler(updateProject));
router.delete("/:id", asyncHandler(deleteProject));
router.get("/:id/stages", asyncHandler(listProjectStages));

export default router;
