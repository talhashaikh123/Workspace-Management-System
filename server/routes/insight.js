import express from "express";

import auth from "../middleware/auth.js";

import {
  getInsights,
} from "../controllers/insight.js";

const router = express.Router();

router.get(
  "/all",
  auth,
  getInsights
);

export default router;