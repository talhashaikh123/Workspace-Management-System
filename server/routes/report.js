import express from "express";

import auth from "../middleware/auth.js";

import { getDailyReport, getMonthlyReport } from "../controllers/report.js";

const router = express.Router();

router.get("/daily", auth, getDailyReport);

router.get("/monthly", auth, getMonthlyReport);

export default router;
