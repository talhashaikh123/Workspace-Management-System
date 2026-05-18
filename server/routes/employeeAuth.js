import express from "express";
import { register, login, getMe } from "../controllers/employeeAuth.js";
import employeeAuth from "../middleware/employeeAuth.js";

const router = express.Router();

router.post("/register", register);

router.post("/login", login);

router.get("/me", employeeAuth, getMe);

export default router;
