import express from "express";

import auth from "../middleware/auth.js";

import {
  createProject,
  getProjects,
  updateProject,
  deleteProject
} from "../controllers/project.js";

const router = express.Router();

router.post(
  "/create",
  auth,
  createProject
);

router.get(
  "/all",
  auth,
  getProjects
);

router.put(
  "/:id",
  auth,
  updateProject
);

router.delete(
  "/:id",
  auth,
  deleteProject
);

export default router;