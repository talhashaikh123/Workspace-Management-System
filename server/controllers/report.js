import Project from "../models/Project.js";

import Task from "../models/Task.js";

import Activity from "../models/Activity.js";

export const getDailyReport =
  async (req, res) => {

    try {

      const today =
        new Date();

      today.setHours(
        0,
        0,
        0,
        0
      );

      // TODAY TASKS
      const tasks =
        await Task.find({
          createdAt: {
            $gte: today,
          },
        });

      // TODAY ACTIVITIES
      const activities =
        await Activity.find({
          createdAt: {
            $gte: today,
          },
        });

      // TODAY PROJECTS
      const projects =
        await Project.find({
          createdAt: {
            $gte: today,
          },
        });

      // COMPLETED TASKS
      const completedTasks =
        tasks.filter(
          (task) =>
            task.status ===
            "Completed"
        );

      res.status(200).json({
        tasksCreated:
          tasks.length,

        completedTasks:
          completedTasks.length,

        activities:
          activities.length,

        projectsCreated:
          projects.length,

        recentActivities:
          activities.slice(0, 5),
      });

    } catch (error) {

      res.status(500).json({
        message: error.message,
      });
    }
  };

  export const getMonthlyReport =
  async (req, res) => {

    try {

      const firstDay =
        new Date(
          new Date().getFullYear(),
          new Date().getMonth(),
          1
        );

      // MONTH TASKS
      const tasks =
        await Task.find({
          createdAt: {
            $gte: firstDay,
          },
        });

      // MONTH PROJECTS
      const projects =
        await Project.find({
          createdAt: {
            $gte: firstDay,
          },
        });

      // MONTH ACTIVITIES
      const activities =
        await Activity.find({
          createdAt: {
            $gte: firstDay,
          },
        });

      // COMPLETED TASKS
      const completedTasks =
        tasks.filter(
          (task) =>
            task.status ===
            "Completed"
        );

      // HIGH PRIORITY TASKS
      const highPriority =
        tasks.filter(
          (task) =>
            task.priority ===
            "High"
        );

      res.status(200).json({

        monthlyProjects:
          projects.length,

        monthlyTasks:
          tasks.length,

        completedTasks:
          completedTasks.length,

        monthlyActivities:
          activities.length,

        highPriorityTasks:
          highPriority.length,

        recentProjects:
          projects.slice(0, 5),
      });

    } catch (error) {

      res.status(500).json({
        message: error.message,
      });
    }
  };