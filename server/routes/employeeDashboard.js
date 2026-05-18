import express from "express";
import { getMyDashboard } from "../controllers/employeeDashboard.js";
import employeeAuth from "../middleware/employeeAuth.js";

const router = express.Router();

router.get("/stats", employeeAuth, getMyDashboard);

export default router;
