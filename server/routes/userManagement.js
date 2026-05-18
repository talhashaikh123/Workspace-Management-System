import express from "express";

import auth from "../middleware/auth.js";

import { getUsers, deleteUser } from "../controllers/userManagement.js";

const router = express.Router();

router.get("/all", auth, getUsers);

router.delete("/:id", auth, deleteUser);

export default router;
