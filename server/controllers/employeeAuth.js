import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import Employee from "../models/Employee.js";
import Notification from "../models/Notification.js";

export const register = async (req, res) => {
  try {
    const { name, email, password, department, position, phone, joinDate } = req.body;

    const existingEmployee = await Employee.findOne({ email });
    if (existingEmployee) {
      return res.status(400).json({ message: "Employee already exists" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const employee = await Employee.create({
      name,
      email,
      password: hashedPassword,
      department,
      position,
      phone,
      joinDate,
      approvalStatus: "Pending",
    });

    // NOTIFY ADMIN
    await Notification.create({
      sender: employee.name,
      receiver: "admin",
      receiverModel: "Admin",
      type: "employee_registered",
      message: `New employee registration request from ${employee.name} (${employee.email})`,
      refId: employee._id.toString(),
    });

    res.status(201).json({
      message: "Registration submitted. Awaiting admin approval.",
      employee: {
        _id: employee._id,
        name: employee.name,
        email: employee.email,
        approvalStatus: employee.approvalStatus,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const employee = await Employee.findOne({ email });
    if (!employee) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, employee.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    if (employee.approvalStatus === "Pending") {
      return res.status(403).json({
        message: "Your account is pending admin approval.",
        approvalStatus: "Pending",
      });
    }

    if (employee.approvalStatus === "Rejected") {
      return res.status(403).json({
        message: `Your account has been rejected. Reason: ${employee.rejectionReason || "No reason provided."}`,
        approvalStatus: "Rejected",
      });
    }

    const token = jwt.sign(
      { id: employee._id, role: "employee" },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.status(200).json({
      token,
      employee: {
        _id: employee._id,
        name: employee.name,
        email: employee.email,
        department: employee.department,
        position: employee.position,
        phone: employee.phone,
        joinDate: employee.joinDate,
        darkMode: employee.darkMode,
        approvalStatus: employee.approvalStatus,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getMe = async (req, res) => {
  try {
    const employee = await Employee.findById(req.employee.id).select("-password");
    res.status(200).json(employee);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
