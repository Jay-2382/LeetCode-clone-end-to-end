import {
  createProblemService,
  getAllProblemsService,
  getProblemByIdService,
  deleteProblemService,
} from "../services/problem.service.js";

export const createProblem = async (req, res) => {
  try {
    const result = await createProblemService(req.body, req.user);
    res.status(201).json(result);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const getAllProblems = async (req, res) => {
  try {
    const result = await getAllProblemsService();
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getProblemById = async (req, res) => {
  try {
    const result = await getProblemByIdService(req.params.id);

    if (!result) {
      return res.status(404).json({ error: "Not found" });
    }

    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const deleteProblem = async (req, res) => {
  try {
    await deleteProblemService(req.params.id, req.user);
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(403).json({ error: err.message });
  }
};