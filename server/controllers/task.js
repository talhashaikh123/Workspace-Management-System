import Task from "../models/Task.js";
import Employee from "../models/Employee.js";
import Notification from "../models/Notification.js";

// CREATE TASK (admin)
export const createTask = async (req, res) => {
  try {
    const task = await Task.create(req.body);
    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET ALL TASKS (admin)
export const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find()
      .populate("assignedTo")
      .populate("assignedToEmployee", "-password")
      .sort({ createdAt: -1 });

    res.status(200).json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE TASK (admin)
export const updateTask = async (req, res) => {
  try {
    const updatedTask = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.status(200).json(updatedTask);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE TASK (admin)
export const deleteTask = async (req, res) => {
  try {
    await Task.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Task deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ASSIGN TASK TO EMPLOYEE + send notification
export const assignTaskToEmployee = async (req, res) => {
  try {
    const { employeeId } = req.body;

    const employee = await Employee.findById(employeeId);
    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    if (employee.approvalStatus !== "Approved") {
      return res.status(400).json({ message: "Employee is not approved yet" });
    }

    const updatedTask = await Task.findByIdAndUpdate(
      req.params.id,
      { assignedToEmployee: employeeId, status: "Assigned" },
      { new: true }
    );

    // NOTIFY EMPLOYEE
    await Notification.create({
      sender: "Admin",
      receiver: employeeId.toString(),
      receiverModel: "Employee",
      type: "task_assigned",
      message: `You have been assigned a new task: "${updatedTask.title}". Priority: ${updatedTask.priority}.`,
      refId: updatedTask._id.toString(),
    });

    res.status(200).json(updatedTask);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET APPROVED EMPLOYEES for assignment dropdown
export const getEmployeesForAssignment = async (req, res) => {
  try {
    const employees = await Employee.find({ approvalStatus: "Approved" })
      .select("-password")
      .sort({ name: 1 });

    res.status(200).json(employees);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
// ADMIN LIVE TASK MONITOR — all tasks with employee info
export const getLiveTaskMonitor = async (req, res) => {
  try {
    const tasks = await Task.find({ assignedToEmployee: { $ne: null } })
      .populate("assignedToEmployee", "name email department position")
      .sort({ updatedAt: -1 });

    res.status(200).json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
