import Team from "../models/Team.js";
import Task from "../models/Task.js";

export const getPerformance = async (req, res) => {
  try {
    // GET ALL MEMBERS
    const members = await Team.find();

    // GET TASKS WITH POPULATED MEMBER
    const tasks = await Task.find().populate("assignedTo");

    const performanceData = members.map((member) => {
      // TASKS OF CURRENT MEMBER.
      
      const memberTasks = tasks.filter(
        (task) => task.assignedTo?._id?.toString() === member._id?.toString(),
      );

      // COMPLETED TASKS
      const completedTasks = memberTasks.filter(
        (task) => task.status === "Completed",
      );

      // EFFICIENCY
      const efficiency =
        memberTasks.length > 0
          ? Math.round((completedTasks.length / memberTasks.length) * 100)
          : 0;

      return {
        name: member.name,
        role: member.role,
        tasks: memberTasks.length,
        completedTasks: completedTasks.length,
        efficiency,
      };
    });

    res.status(200).json(performanceData);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
