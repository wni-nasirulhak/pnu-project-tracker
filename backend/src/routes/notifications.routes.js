import { Router } from "express";

import {
  listMyNotifications,
  markAllRead,
  markRead,
} from "../controllers/notifications.controller.js";
import { authRequired } from "../middleware/auth.js";
import { asyncHandler } from "../lib/http.js";

const router = Router();

router.use(authRequired);

router.get("/", asyncHandler(listMyNotifications));
// "/read-all" must be declared before "/:id" so it isn't captured as an id.
router.patch("/read-all", asyncHandler(markAllRead));
router.patch("/:id", asyncHandler(markRead));

export default router;
