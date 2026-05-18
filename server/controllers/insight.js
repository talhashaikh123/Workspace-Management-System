import Project from "../models/Project.js";

import Task from "../models/Task.js";

import Team from "../models/Team.js";

export const getInsights =
  async (req, res) => {

    try {

      const projects =
        await Project.find();

      const tasks =
        await Task.find();

      const members =
        await Team.find();

      const completedProjects =
        projects.filter(
          (project) =>
            project.status ===
            "Completed"
        );

      const reviewTasks =
        tasks.filter(
          (task) =>
            task.status ===
            "Review"
        );

      const highPriorityTasks =
        tasks.filter(
          (task) =>
            task.priority ===
            "High"
        );

      const completedTasks =
        tasks.filter(
          (task) =>
            task.status ===
            "Completed"
        );

      const productivity =
        tasks.length > 0
          ? (
              completedTasks.length /
              tasks.length
            ) * 100
          : 0;

      // BUILD INSIGHTS
      const insights = [];

      // PRODUCTIVITY
      if (productivity >= 70) {

        insights.push({
          type: "success",

          title:
            "Strong Team Productivity",

          message:
            "Workspace productivity is performing at a high level.",
        });

      } else {

        insights.push({
          type: "warning",

          title:
            "Productivity Needs Attention",

          message:
            "Task completion rate is currently below expected performance.",
        });
      }

      // REVIEW TASKS
      if (reviewTasks.length >= 5) {

        insights.push({
          type: "warning",

          title:
            "Pending Reviews Increasing",

          message:
            "Several tasks are waiting for review approval.",
        });
      }

      // HIGH PRIORITY
      if (highPriorityTasks.length >= 5) {

        insights.push({
          type: "error",

          title:
            "High Workload Detected",

          message:
            "Large number of high-priority tasks currently active.",
        });
      }

      // PROJECT STATUS
      if (
        completedProjects.length >=
        5
      ) {

        insights.push({
          type: "success",

          title:
            "Projects Completing Successfully",

          message:
            "Multiple projects have been completed recently.",
        });
      }

      res.status(200).json({
        totalProjects:
          projects.length,

        totalTasks:
          tasks.length,

        productivity:
          productivity.toFixed(0),

        insights,
      });

    } catch (error) {

      res.status(500).json({
        message: error.message,
      });
    }
  };