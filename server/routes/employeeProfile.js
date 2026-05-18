import express from "express";
import { updateProfile, changePassword } from "../controllers/employeeProfile.js";
import employeeAuth from "../middleware/employeeAuth.js";

const router = express.Router();

router.put("/update", employeeAuth, updateProfile);

router.put("/change-password", employeeAuth, changePassword);

export default router;
