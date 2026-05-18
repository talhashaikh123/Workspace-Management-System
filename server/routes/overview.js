import express from "express";

import auth from "../middleware/auth.js";

import {
  getOverview,
} from "../controllers/overview.js";

const router = express.Router();

router.get(
  "/all",
  auth,
  getOverview
);

export default router;