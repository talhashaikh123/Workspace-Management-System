import express from "express";
import auth from "../middleware/auth.js";
import {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
  assignTaskToEmployee,
  getEmployeesForAssignment,
  getLiveTaskMonitor,
} from "../controllers/task.js";

const router = express.Router();

router.post("/create", auth, createTask);
router.get("/all", auth, getTasks);
router.get("/employees", auth, getEmployeesForAssignment);
router.get("/monitor", auth, getLiveTaskMonitor);
router.put("/:id", auth, updateTask);
router.put("/:id/assign-employee", auth, assignTaskToEmployee);
router.delete("/:id", auth, deleteTask);

export default router;
