import { z } from "zod";
import { TaskPriority } from "../types/task.types";
import { VALIDATION_MESSAGES as MSG } from "../messages/validation.messages";

const objectIdSchema = z
  .string({ error: MSG.COLUMN_ID_REQUIRED })
  .regex(/^[0-9a-fA-F]{24}$/, MSG.COLUMN_ID_INVALID);

/* ════ ▶ CREATE TASK SCHEMA ════ */
/* .strict() rejects any key not defined below instead of silently stripping it */

export const createTaskSchema = z
  .object({
    title: z
      .string({ error: MSG.TITLE_REQUIRED })
      .trim()
      .min(1, MSG.TITLE_EMPTY)
      .max(150, MSG.TITLE_MAX),
    description: z.string().trim().max(1000, MSG.DESCRIPTION_MAX).optional(),
    column: objectIdSchema,
    priority: z.enum(TaskPriority).optional(),
    dueDate: z.coerce.date({ error: MSG.DUE_DATE_INVALID }).optional(),
    order: z.coerce.number().int().min(0).optional(),
  })
  .strict();

/* ════ ▶ UPDATE TASK SCHEMA ════ */
/* Same fields as create, all optional; at least one must be present */

export const updateTaskSchema = createTaskSchema
  .partial()
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: MSG.AT_LEAST_ONE_FIELD,
  });

/* ════ ▶ GET ALL TASKS QUERY SCHEMA ════ */

export const getAllTasksQuerySchema = z
  .object({
    column: z.string().regex(/^[0-9a-fA-F]{24}$/, MSG.COLUMN_ID_INVALID).optional(),
    priority: z.enum(TaskPriority).optional(),
    search: z.string().trim().optional(),
    page: z.coerce.number().int().min(1).optional(),
    limit: z.coerce.number().int().min(1).max(100).optional(),
  })
  .strict();

/* ════ ▶ MONGODB OBJECT ID PARAM SCHEMA ════ */

export const taskIdParamSchema = z
  .object({
    id: z.string().regex(/^[0-9a-fA-F]{24}$/, MSG.TASK_ID_INVALID),
  })
  .strict();

export type CreateTaskInput = z.infer<typeof createTaskSchema>;
export type UpdateTaskInput = z.infer<typeof updateTaskSchema>;
