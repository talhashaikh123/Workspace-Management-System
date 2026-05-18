import express from "express";

import auth from "../middleware/auth.js";

import {
  createMember,
  getMembers,
  deleteMember,
} from "../controllers/team.js";

const router = express.Router();

router.post(
  "/create",
  auth,
  createMember
);

router.get(
  "/all",
  auth,
  getMembers
);

router.delete(
  "/:id",
  auth,
  deleteMember
);

export default router;