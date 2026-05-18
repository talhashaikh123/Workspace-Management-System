import express from "express";

import auth from "../middleware/auth.js";

import {
  getAnalytics,
} from "../controllers/analytics.js";

const router = express.Router();

router.get(
  "/overview",
  auth,
  getAnalytics
);

export default router;