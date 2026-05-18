import express from "express";

import auth from "../middleware/auth.js";

import { getPerformance } from "../controllers/performance.js";

const router = express.Router();

router.get("/all", auth, getPerformance);

export default router;
