import { Router } from "express";

import {
  listUsers,
  createUser,
  updateUser,
  listTerms,
  createTerm,
  updateTerm,
  updateStage,
} from "../controllers/admin.controller.js";
import { authRequired, requireRole } from "../middleware/auth.js";
import { asyncHandler } from "../lib/http.js";
import { ROLES } from "../constants.js";

const router = Router();

router.use(authRequired, requireRole(ROLES.ADMIN));

// Users
router.get("/users", asyncHandler(listUsers));
router.post("/users", asyncHandler(createUser));
router.patch("/users/:id", asyncHandler(updateUser));

// Academic terms
router.get("/terms", asyncHandler(listTerms));
router.post("/terms", asyncHandler(createTerm));
router.patch("/terms/:id", asyncHandler(updateTerm));

// Stage template
router.patch("/stages/:id", asyncHandler(updateStage));

export default router;
