import express from "express";
import {
  createProblem,
  getAllProblems,
  getProblemById,
  deleteProblem,
} from "../controllers/problem.controller.js";

import { auth } from "../middleware/authMiddleware.js";
import { requirePermission } from "../middleware/authMiddleware.js";
import { createProblemSchema } from "../schema/problemSchema.js";

const router = express.Router();

    router.post("/", auth, 
         requirePermission("CREATE_PROBLEM"),
         validateProblemCreateReqBody(createProblemSchema), 
         createProblem);

router.get("/", getAllProblems);

router.get("/:id", getProblemById);

router.delete(
  "/:id",
  auth,
  requirePermission("DELETE_PROBLEM"),
  deleteProblem
);

export default router;