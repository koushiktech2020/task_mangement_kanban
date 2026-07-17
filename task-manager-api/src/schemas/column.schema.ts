import { z } from "zod";
import { VALIDATION_MESSAGES as MSG } from "../messages/validation.messages";

/* ════ ▶ CREATE COLUMN SCHEMA ════ */

export const createColumnSchema = z
  .object({
    name: z
      .string({ error: MSG.COLUMN_NAME_REQUIRED })
      .trim()
      .min(1, MSG.COLUMN_NAME_EMPTY)
      .max(50, MSG.COLUMN_NAME_MAX),
    color: z.string().trim().optional(),
  })
  .strict();

/* ════ ▶ UPDATE COLUMN SCHEMA ════ */

export const updateColumnSchema = z
  .object({
    name: z.string().trim().min(1, MSG.COLUMN_NAME_EMPTY).max(50, MSG.COLUMN_NAME_MAX).optional(),
    color: z.string().trim().optional(),
    order: z.coerce.number().int().min(0).optional(),
  })
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: MSG.AT_LEAST_ONE_FIELD,
  });

/* ════ ▶ MONGODB OBJECT ID PARAM SCHEMA ════ */

export const columnIdParamSchema = z
  .object({
    id: z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid column id"),
  })
  .strict();

export type CreateColumnInput = z.infer<typeof createColumnSchema>;
export type UpdateColumnInput = z.infer<typeof updateColumnSchema>;
