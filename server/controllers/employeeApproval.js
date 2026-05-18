import Employee from "../models/Employee.js";
import Team from "../models/Team.js";
import Notification from "../models/Notification.js";

// GET ALL PENDING EMPLOYEES
export const getPendingEmployees = async (req, res) => {
  try {
    const employees = await Employee.find({ approvalStatus: "Pending" })
      .select("-password")
      .sort({ createdAt: -1 });

    res.status(200).json(employees);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET ALL APPROVED EMPLOYEES
export const getApprovedEmployees = async (req, res) => {
  try {
    const employees = await Employee.find({ approvalStatus: "Approved" })
      .select("-password")
      .sort({ name: 1 });

    res.status(200).json(employees);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET ALL EMPLOYEES (any status)
export const getAllEmployees = async (req, res) => {
  try {
    const employees = await Employee.find()
      .select("-password")
      .sort({ createdAt: -1 });

    res.status(200).json(employees);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// APPROVE EMPLOYEE
export const approveEmployee = async (req, res) => {
  try {
    const employee = await Employee.findByIdAndUpdate(
      req.params.id,
      {
        approvalStatus: "Approved",
        approvedAt: new Date(),
      },
      { new: true }
    ).select("-password");

    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    // AUTO-ADD TO TEAM if not already there
    const existingTeamMember = await Team.findOne({ email: employee.email });
    if (!existingTeamMember) {
      await Team.create({
        name: employee.name,
        email: employee.email,
        role: "Member",
        employeeRef: employee._id,
      });
    }

    // NOTIFY EMPLOYEE
    await Notification.create({
      sender: "Admin",
      receiver: employee._id.toString(),
      receiverModel: "Employee",
      type: "employee_approved",
      message: "Your account has been approved. You can now log in to the Employee Portal.",
      refId: employee._id.toString(),
    });

    res.status(200).json({ message: "Employee approved", employee });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// REJECT EMPLOYEE
export const rejectEmployee = async (req, res) => {
  try {
    const { reason } = req.body;

    const employee = await Employee.findByIdAndUpdate(
      req.params.id,
      {
        approvalStatus: "Rejected",
        rejectedAt: new Date(),
        rejectionReason: reason || "",
      },
      { new: true }
    ).select("-password");

    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    // NOTIFY EMPLOYEE
    await Notification.create({
      sender: "Admin",
      receiver: employee._id.toString(),
      receiverModel: "Employee",
      type: "employee_rejected",
      message: `Your account registration has been rejected. ${reason ? "Reason: " + reason : ""}`,
      refId: employee._id.toString(),
    });

    res.status(200).json({ message: "Employee rejected", employee });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// SYNC — add any approved employees missing from Team collection
export const syncApprovedToTeam = async (req, res) => {
  try {
    const approvedEmployees = await Employee.find({ approvalStatus: "Approved" });

    let synced = 0;
    for (const emp of approvedEmployees) {
      const exists = await Team.findOne({ email: emp.email });
      if (!exists) {
        await Team.create({
          name: emp.name,
          email: emp.email,
          role: "Member",
          employeeRef: emp._id,
        });
        synced++;
      }
    }

    res.status(200).json({ message: `Synced ${synced} employee(s) to team.` });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
