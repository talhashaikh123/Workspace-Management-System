import express from "express";
import auth from "../middleware/auth.js";
import {
  getPendingEmployees,
  getApprovedEmployees,
  getAllEmployees,
  approveEmployee,
  rejectEmployee,
  syncApprovedToTeam,
} from "../controllers/employeeApproval.js";

const router = express.Router();

router.get("/pending", auth, getPendingEmployees);
router.get("/approved", auth, getApprovedEmployees);
router.get("/all", auth, getAllEmployees);
router.put("/:id/approve", auth, approveEmployee);
router.put("/:id/reject", auth, rejectEmployee);
router.post("/sync-team", auth, syncApprovedToTeam);

export default router;
