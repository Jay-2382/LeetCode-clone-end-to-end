import prisma from "../prismaClient.js";

export const problemRepository = {
  create: (data) => {
    return prisma.problem.create({
      data,
      include: {
        problemTopics: {
          include: {
            topic: true,
          },
        },
      },
    });
  },

  findAll: () => {
    return prisma.problem.findMany({
      include: {
        problemTopics: {
          include: {
            topic: true,
          },
        },
      },
    });
  },

  findById: (id) => {
    return prisma.problem.findUnique({
      where: { problemId: Number(id) },
      include: {
        problemTopics: {
          include: {
            topic: true,
          },
        },
      },
    });
  },

  delete: (id) => {
    return prisma.problem.delete({
      where: { problemId: Number(id) },
    });
  },
};