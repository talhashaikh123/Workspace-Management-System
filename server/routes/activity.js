import express from "express";

import auth from "../middleware/auth.js";

import {
  getActivities,
} from "../controllers/activity.js";

const router = express.Router();

router.get(
  "/all",
  auth,
  getActivities
);

export default router;