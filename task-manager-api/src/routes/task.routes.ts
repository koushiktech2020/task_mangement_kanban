import { Router } from "express";
import {
  createTask,
  getAllTasks,
  getTaskById,
  updateTask,
  deleteTask,
  importTasks,
} from "../controllers/task.controller";
import { authMiddleware } from "../middlewares/auth.middleware";
import { validate } from "../middlewares/validate.middleware";
import { uploadTasksFile } from "../middlewares/upload.middleware";
import {
  createTaskSchema,
  updateTaskSchema,
  getAllTasksQuerySchema,
  taskIdParamSchema,
} from "../schemas/task.schema";

/* ════ ▶ TASK ROUTES ════ */
/* All routes below require a valid JWT (checked at route level) */

const router = Router();

router.use(authMiddleware);

router.post("/import", uploadTasksFile, importTasks);
router.post("/", validate(createTaskSchema), createTask);
router.get("/", validate(getAllTasksQuerySchema, "query"), getAllTasks);
router.get("/:id", validate(taskIdParamSchema, "params"), getTaskById);
router.patch(
  "/:id",
  validate(taskIdParamSchema, "params"),
  validate(updateTaskSchema),
  updateTask
);
router.delete("/:id", validate(taskIdParamSchema, "params"), deleteTask);

export default router;
