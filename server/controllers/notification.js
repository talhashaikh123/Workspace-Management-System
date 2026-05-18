import Notification from "../models/Notification.js";

// GET ADMIN NOTIFICATIONS
export const getAdminNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find({ receiver: "admin" })
      .sort({ createdAt: -1 })
      .limit(50);

    res.status(200).json(notifications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET EMPLOYEE NOTIFICATIONS
export const getEmployeeNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find({
      receiver: req.employee.id,
    })
      .sort({ createdAt: -1 })
      .limit(50);

    res.status(200).json(notifications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// MARK ADMIN NOTIFICATIONS AS READ
export const markAdminNotificationsRead = async (req, res) => {
  try {
    await Notification.updateMany(
      { receiver: "admin", isRead: false },
      { isRead: true }
    );
    res.status(200).json({ message: "Marked as read" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// MARK EMPLOYEE NOTIFICATIONS AS READ
export const markEmployeeNotificationsRead = async (req, res) => {
  try {
    await Notification.updateMany(
      { receiver: req.employee.id, isRead: false },
      { isRead: true }
    );
    res.status(200).json({ message: "Marked as read" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET UNREAD COUNT FOR ADMIN
export const getAdminUnreadCount = async (req, res) => {
  try {
    const count = await Notification.countDocuments({
      receiver: "admin",
      isRead: false,
    });
    res.status(200).json({ count });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET UNREAD COUNT FOR EMPLOYEE
export const getEmployeeUnreadCount = async (req, res) => {
  try {
    const count = await Notification.countDocuments({
      receiver: req.employee.id,
      isRead: false,
    });
    res.status(200).json({ count });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
