import { Router } from "express";
import {
  createColumn,
  getAllColumns,
  updateColumn,
  deleteColumn,
} from "../controllers/column.controller";
import { authMiddleware } from "../middlewares/auth.middleware";
import { validate } from "../middlewares/validate.middleware";
import { createColumnSchema, updateColumnSchema, columnIdParamSchema } from "../schemas/column.schema";

/* ════ ▶ COLUMN ROUTES ════ */
/* All routes below require a valid JWT (checked at route level) */

const router = Router();

router.use(authMiddleware);

router.post("/", validate(createColumnSchema), createColumn);
router.get("/", getAllColumns);
router.patch(
  "/:id",
  validate(columnIdParamSchema, "params"),
  validate(updateColumnSchema),
  updateColumn
);
router.delete("/:id", validate(columnIdParamSchema, "params"), deleteColumn);

export default router;
