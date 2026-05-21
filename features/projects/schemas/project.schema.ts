import { z } from "zod";

export const projectSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  status: z.enum(["active", "draft", "archived"]),
  type: z.enum(["web", "mobile", "ai"]),
  updatedAt: z.string(),
  members: z.number().int().nonnegative(),
});

export const projectListSchema = z.array(projectSchema);
