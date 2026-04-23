import { z } from "zod";

export const createReferenceSchema = z.object({
  body: z.object({
    title: z.string().trim().min(1, "title is required").max(120),
  }),
});
