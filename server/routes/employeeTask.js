import express from "express";
import employeeAuth from "../middleware/employeeAuth.js";
import {
  getMyTasks,
  startTask,
  pauseTask,
  resumeTask,
  completeTask,
  submitForReview,
} from "../controllers/employeeTask.js";

const router = express.Router();

router.get("/my-tasks", employeeAuth, getMyTasks);
router.put("/:id/start", employeeAuth, startTask);
router.put("/:id/pause", employeeAuth, pauseTask);
router.put("/:id/resume", employeeAuth, resumeTask);
router.put("/:id/complete", employeeAuth, completeTask);
router.put("/:id/review", employeeAuth, submitForReview);

export default router;
