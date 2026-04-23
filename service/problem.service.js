import { problemRepository } from "../repositories/problem.repository.js";

export const createProblemService = async (data, user) => {
  if (user.role !== "ADMIN") {
    throw new Error("Unauthorized");
  }

  return await problemRepository.create({
    title: data.title,
    description: data.description,
    problemTopics: {
      create: data.topicIds.map((id) => ({
        topic: {
          connect: { topicId: id },
        },
      })),
    },
  });
};

export const getAllProblemsService = async () => {
  return await problemRepository.findAll();
};

export const getProblemByIdService = async (id) => {
  return await problemRepository.findById(id);
};

export const deleteProblemService = async (id, user) => {
  if (user.role !== "ADMIN") {
    throw new Error("Unauthorized");
  }

  return await problemRepository.delete(id);
};