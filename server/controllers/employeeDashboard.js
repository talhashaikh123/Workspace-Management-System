import Task from "../models/Task.js";
import mongoose from "mongoose";

// GET PERSONAL DASHBOARD STATS
export const getMyDashboard = async (req, res) => {
  try {
    const employeeId = new mongoose.Types.ObjectId(req.employee.id);

    const tasks = await Task.find({ assignedToEmployee: employeeId });

    const totalTasks = tasks.length;
    const completedTasks = tasks.filter((t) => t.status === "Completed").length;
    const inProgressTasks = tasks.filter((t) => t.status === "In Progress").length;
    const reviewTasks = tasks.filter((t) => t.status === "Review").length;
    const assignedTasks = tasks.filter((t) => t.status === "Assigned").length;
    const pausedTasks = tasks.filter((t) => t.status === "Paused").length;
    const highPriorityTasks = tasks.filter((t) => t.priority === "High").length;

    const efficiency =
      totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

    const totalTimeWorked = tasks.reduce((acc, t) => acc + (t.totalTime || 0), 0);

    const activeTask = tasks.find((t) => t.isRunning) || null;

    const recentTasks = [...tasks]
      .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
      .slice(0, 5)
      .map((t) => ({
        _id: t._id,
        title: t.title,
        status: t.status,
        priority: t.priority,
        dueDate: t.dueDate,
        isRunning: t.isRunning,
        totalTime: t.totalTime,
      }));

    res.status(200).json({
      totalTasks,
      completedTasks,
      inProgressTasks,
      reviewTasks,
      assignedTasks,
      pausedTasks,
      highPriorityTasks,
      efficiency,
      totalTimeWorked,
      activeTask: activeTask
        ? {
            _id: activeTask._id,
            title: activeTask.title,
            priority: activeTask.priority,
            startedAt: activeTask.startedAt,
            lastResumedAt: activeTask.lastResumedAt,
            totalTime: activeTask.totalTime,
          }
        : null,
      recentTasks,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
