import bcrypt from "bcryptjs";
import Employee from "../models/Employee.js";

// UPDATE EMPLOYEE PROFILE
export const updateProfile = async (req, res) => {
  try {
    const { name, email, department, position, phone, joinDate, darkMode } = req.body;

    const updated = await Employee.findByIdAndUpdate(
      req.employee.id,
      { name, email, department, position, phone, joinDate, darkMode },
      { new: true }
    ).select("-password");

    res.status(200).json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// CHANGE PASSWORD
export const changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    const employee = await Employee.findById(req.employee.id);

    const isMatch = await bcrypt.compare(currentPassword, employee.password);

    if (!isMatch) {
      return res.status(400).json({ message: "Current password is incorrect" });
    }

    const salt = await bcrypt.genSalt(10);
    employee.password = await bcrypt.hash(newPassword, salt);
    await employee.save();

    res.status(200).json({ message: "Password updated successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
