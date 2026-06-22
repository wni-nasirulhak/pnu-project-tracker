import { Router } from "express";

import { listStages } from "../controllers/stages.controller.js";
import { authRequired } from "../middleware/auth.js";
import { asyncHandler } from "../lib/http.js";

const router = Router();

router.get("/", authRequired, asyncHandler(listStages));

export default router;
