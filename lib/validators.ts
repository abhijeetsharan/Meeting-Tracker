import { z } from "zod";

export const ActionItemSchema = z.object({
  task: z.string(),
  owner: z.string().nullable(),
  due_date: z.string().nullable(),
});

export const ActionItemArraySchema = z.array(ActionItemSchema);