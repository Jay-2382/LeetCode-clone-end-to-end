import { z } from "zod";

export const createProblemSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  topicIds: z.array(z.number().int()),
});