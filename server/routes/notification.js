import express from "express";
import auth from "../middleware/auth.js";
import employeeAuth from "../middleware/employeeAuth.js";
import {
  getAdminNotifications,
  getEmployeeNotifications,
  markAdminNotificationsRead,
  markEmployeeNotificationsRead,
  getAdminUnreadCount,
  getEmployeeUnreadCount,
} from "../controllers/notification.js";

const router = express.Router();

// ADMIN ROUTES
router.get("/admin", auth, getAdminNotifications);
router.put("/admin/read", auth, markAdminNotificationsRead);
router.get("/admin/unread-count", auth, getAdminUnreadCount);

// EMPLOYEE ROUTES
router.get("/employee", employeeAuth, getEmployeeNotifications);
router.put("/employee/read", employeeAuth, markEmployeeNotificationsRead);
router.get("/employee/unread-count", employeeAuth, getEmployeeUnreadCount);

export default router;
