import Project from "../models/Project.js";

import Team from "../models/Team.js";

import Activity from "../models/Activity.js";

export const getAnalytics =
  async (req, res) => {

    try {

      const totalProjects =
        await Project.countDocuments();

      const completedProjects =
        await Project.countDocuments({
          status: "Completed",
        });

      const totalMembers =
        await Team.countDocuments();

      const totalActivities =
        await Activity.countDocuments();

      res.status(200).json({
        totalProjects,
        completedProjects,
        totalMembers,
        totalActivities,
      });

    } catch (error) {

      res.status(500).json({
        message: error.message,
      });
    }
  };