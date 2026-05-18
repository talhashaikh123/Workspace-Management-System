import Project from "../models/Project.js";

import Task from "../models/Task.js";

import Team from "../models/Team.js";

import Activity from "../models/Activity.js";

export const getOverview = async (req, res) => {
  try {
    const projects = await Project.find();

    const tasks = await Task.find();

    const members = await Team.find();

    const activities = await Activity.find();

    // COMPLETED PROJECTS
    const completedProjects = projects.filter(
      (project) => project.status === "Completed",
    );

    // COMPLETED TASKS
    const completedTasks = tasks.filter((task) => task.status === "Completed");

    // PRODUCTIVITY
    const productivity =
      tasks.length > 0 ? (completedTasks.length / tasks.length) * 100 : 0;

    // WORKSPACE HEALTH
    const workspaceHealth =
      productivity >= 70
        ? "Excellent"
        : productivity >= 50
          ? "Stable"
          : "Needs Attention";

    res.status(200).json({
      totalProjects: projects.length,

      completedProjects: completedProjects.length,

      totalTasks: tasks.length,

      completedTasks: completedTasks.length,

      totalMembers: members.length,

      totalActivities: activities.length,

      productivity: productivity.toFixed(0),

      workspaceHealth,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
