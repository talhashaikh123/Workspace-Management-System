import Task from "../models/Task.js";
import Employee from "../models/Employee.js";
import Notification from "../models/Notification.js";
import mongoose from "mongoose";

// ─── HELPER: get employee name from DB ───────────────────────────────────────
const getEmployeeName = async (id) => {
  const emp = await Employee.findById(id).select("name");
  return emp?.name || "Employee";
};

// ─── HELPER: format seconds ───────────────────────────────────────────────────
const formatTime = (seconds) => {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  return `${h}h ${m}m ${s}s`;
};

// ─── GET MY TASKS ─────────────────────────────────────────────────────────────
// Finds tasks where assignedToEmployee === logged-in employee's _id from JWT
export const getMyTasks = async (req, res) => {
  try {
    const employeeId = new mongoose.Types.ObjectId(req.employee.id);

    const tasks = await Task.find({ assignedToEmployee: employeeId })
      .sort({ createdAt: -1 });

    res.status(200).json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ─── START TASK ───────────────────────────────────────────────────────────────
export const startTask = async (req, res) => {
  try {
    const employeeId = new mongoose.Types.ObjectId(req.employee.id);

    const task = await Task.findOne({
      _id: req.params.id,
      assignedToEmployee: employeeId,
    });

    if (!task) {
      return res.status(404).json({ message: "Task not found or not assigned to you" });
    }

    if (task.isRunning) {
      return res.status(400).json({ message: "Task is already running" });
    }

    const now = new Date();
    task.status = "In Progress";
    task.isRunning = true;
    task.lastResumedAt = now;
    if (!task.startedAt) task.startedAt = now;

    await task.save();

    const empName = await getEmployeeName(req.employee.id);

    await Notification.create({
      sender: empName,
      receiver: "admin",
      receiverModel: "Admin",
      type: "task_started",
      message: `${empName} started task: "${task.title}".`,
      refId: task._id.toString(),
    });

    res.status(200).json(task);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ─── PAUSE TASK ───────────────────────────────────────────────────────────────
export const pauseTask = async (req, res) => {
  try {
    const employeeId = new mongoose.Types.ObjectId(req.employee.id);

    const task = await Task.findOne({
      _id: req.params.id,
      assignedToEmployee: employeeId,
    });

    if (!task) {
      return res.status(404).json({ message: "Task not found or not assigned to you" });
    }

    if (!task.isRunning) {
      return res.status(400).json({ message: "Task is not running" });
    }

    const now = new Date();
    const elapsed = Math.floor((now - new Date(task.lastResumedAt)) / 1000);

    task.totalTime += elapsed;
    task.isRunning = false;
    task.status = "Paused";
    task.lastResumedAt = null;

    await task.save();

    res.status(200).json(task);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ─── RESUME TASK ──────────────────────────────────────────────────────────────
export const resumeTask = async (req, res) => {
  try {
    const employeeId = new mongoose.Types.ObjectId(req.employee.id);

    const task = await Task.findOne({
      _id: req.params.id,
      assignedToEmployee: employeeId,
    });

    if (!task) {
      return res.status(404).json({ message: "Task not found or not assigned to you" });
    }

    if (task.isRunning) {
      return res.status(400).json({ message: "Task is already running" });
    }

    task.isRunning = true;
    task.status = "In Progress";
    task.lastResumedAt = new Date();

    await task.save();

    res.status(200).json(task);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ─── COMPLETE TASK ────────────────────────────────────────────────────────────
export const completeTask = async (req, res) => {
  try {
    const employeeId = new mongoose.Types.ObjectId(req.employee.id);

    const task = await Task.findOne({
      _id: req.params.id,
      assignedToEmployee: employeeId,
    });

    if (!task) {
      return res.status(404).json({ message: "Task not found or not assigned to you" });
    }

    const now = new Date();

    if (task.isRunning && task.lastResumedAt) {
      const elapsed = Math.floor((now - new Date(task.lastResumedAt)) / 1000);
      task.totalTime += elapsed;
    }

    task.status = "Completed";
    task.isRunning = false;
    task.completedAt = now;
    task.lastResumedAt = null;

    await task.save();

    const empName = await getEmployeeName(req.employee.id);

    await Notification.create({
      sender: empName,
      receiver: "admin",
      receiverModel: "Admin",
      type: "task_completed",
      message: `${empName} completed task: "${task.title}". Total time: ${formatTime(task.totalTime)}.`,
      refId: task._id.toString(),
    });

    res.status(200).json(task);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ─── SUBMIT FOR REVIEW ────────────────────────────────────────────────────────
export const submitForReview = async (req, res) => {
  try {
    const employeeId = new mongoose.Types.ObjectId(req.employee.id);

    const task = await Task.findOne({
      _id: req.params.id,
      assignedToEmployee: employeeId,
    });

    if (!task) {
      return res.status(404).json({ message: "Task not found or not assigned to you" });
    }

    if (task.isRunning && task.lastResumedAt) {
      const elapsed = Math.floor((new Date() - new Date(task.lastResumedAt)) / 1000);
      task.totalTime += elapsed;
      task.isRunning = false;
      task.lastResumedAt = null;
    }

    task.status = "Review";
    await task.save();

    const empName = await getEmployeeName(req.employee.id);

    await Notification.create({
      sender: empName,
      receiver: "admin",
      receiverModel: "Admin",
      type: "task_review",
      message: `${empName} submitted task "${task.title}" for review.`,
      refId: task._id.toString(),
    });

    res.status(200).json(task);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
