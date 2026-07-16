import { Request, Response, NextFunction } from "express";
import { ZodType, ZodError } from "zod";
import { ApiError } from "../utils/ApiError";

/* ════ ▶ VALIDATION TARGET ════ */

type ValidationTarget = "body" | "query" | "params";

/* ════ ▶ FORMAT ZOD ERRORS INTO A SINGLE READABLE MESSAGE ════ */

const formatZodError = (error: ZodError): string => {
  return error.issues
    .map((issue) => {
      const field = issue.path.join(".") || "value";
      return `${field}: ${issue.message}`;
    })
    .join(", ");
};

/* ════ ▶ VALIDATE MIDDLEWARE (route-level, schema-driven) ════ */
/* Usage: router.post("/", validate(createTaskSchema), createTask) */

export const validate = (schema: ZodType, target: ValidationTarget = "body") => {
  return (req: Request, res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req[target]);

    if (!result.success) {
      throw new ApiError(400, formatZodError(result.error));
    }

    // Replace with parsed/coerced data (defaults applied, unknown keys stripped if schema uses .strict()/.strip())
    req[target] = result.data;
    next();
  };
};
