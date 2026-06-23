import { Router } from "express";

import { overview, overviewCsv } from "../controllers/reports.controller.js";
import { authRequired, requireRole } from "../middleware/auth.js";
import { asyncHandler } from "../lib/http.js";
import { ROLES } from "../constants.js";

const router = Router();

router.use(authRequired, requireRole(ROLES.ADVISOR, ROLES.ADMIN));

router.get("/overview", asyncHandler(overview));
router.get("/overview.csv", asyncHandler(overviewCsv));

export default router;
