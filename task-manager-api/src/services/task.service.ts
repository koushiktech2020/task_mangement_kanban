import mongoose from "mongoose";
import { Task } from "../models/task.model";
import { ApiError } from "../utils/ApiError";
import { RESPONSE_MESSAGES as MSG } from "../messages/response.messages";
import { VALIDATION_MESSAGES as VMSG } from "../messages/validation.messages";
import { assertColumnBelongsToUser } from "./column.service";
import { CreateTaskDTO, UpdateTaskDTO, ITask } from "../types/task.types";

/* ════ ▶ HELPER: VALIDATE OBJECT ID ════ */

const isValidObjectId = (id: string): boolean => mongoose.Types.ObjectId.isValid(id);

/* ════ ▶ TYPES ════ */

export interface GetAllTasksQuery {
  column?: string;
  priority?: string;
  search?: string;
  page?: number;
  limit?: number;
}

export interface PaginatedTasks {
  tasks: ITask[];
  count: number;
}

/* ════ ▶ CREATE TASK (bound to the logged-in user) ════ */
/* Body has already passed through Zod validation at the route level.
   The target column still needs an ownership check here — otherwise a
   user could file a task under someone else's column by guessing its id. */

export const createTaskService = async (userId: string, body: CreateTaskDTO): Promise<ITask> => {
  await assertColumnBelongsToUser(userId, body.column);

  const order =
    body.order ?? (await Task.countDocuments({ user: userId, column: body.column }));

  const task = await Task.create({
    user: userId,
    column: body.column,
    title: body.title,
    description: body.description,
    priority: body.priority,
    dueDate: body.dueDate,
    order,
  });

  return task;
};

/* ════ ▶ GET ALL TASKS FOR THE LOGGED-IN USER (filter + pagination) ════ */
/* Soft-deleted tasks are excluded automatically by the model's query middleware. */

export const getAllTasksService = async (
  userId: string,
  query: GetAllTasksQuery
): Promise<PaginatedTasks> => {
  const { column, priority, search } = query;

  const page = Math.max(query.page || 1, 1);
  const limit = Math.max(query.limit || 10, 1);
  const skip = (page - 1) * limit;

  const filter: Record<string, unknown> = { user: userId };
  if (column) filter.column = column;
  if (priority) filter.priority = priority;
  if (search) filter.$text = { $search: search };

  const [tasks, total] = await Promise.all([
    Task.find(filter).sort({ column: 1, order: 1 }).skip(skip).limit(limit),
    Task.countDocuments(filter),
  ]);

  return {
    tasks,
    count: total,
  };
};

/* ════ ▶ GET SINGLE TASK BY ID (only if it belongs to the user, and is not deleted) ════ */

export const getTaskByIdService = async (userId: string, id: string): Promise<ITask> => {
  if (!isValidObjectId(id)) {
    throw new ApiError(400, VMSG.TASK_ID_INVALID);
  }

  const task = await Task.findOne({ _id: id, user: userId });

  if (!task) {
    throw new ApiError(404, MSG.TASK_NOT_FOUND);
  }

  return task;
};

/* ════ ▶ UPDATE TASK (only if it belongs to the user, and is not deleted) ════ */
/* If the update moves the task to a different column (drag-and-drop, or
   editing the form), that column's ownership is re-verified too. */

export const updateTaskService = async (
  userId: string,
  id: string,
  body: UpdateTaskDTO
): Promise<ITask> => {
  if (!isValidObjectId(id)) {
    throw new ApiError(400, VMSG.TASK_ID_INVALID);
  }

  if (body.column) {
    await assertColumnBelongsToUser(userId, body.column);
  }

  const task = await Task.findOneAndUpdate({ _id: id, user: userId }, body, {
    new: true,
    runValidators: true,
  });

  if (!task) {
    throw new ApiError(404, MSG.TASK_NOT_FOUND);
  }

  return task;
};

/* ════ ▶ SOFT DELETE TASK (only if it belongs to the user) ════ */
/* Instead of removing the document, marks it isDeleted: true + records deletedAt.
   The query middleware on the model then hides it from all normal reads. */

export const deleteTaskService = async (userId: string, id: string): Promise<ITask> => {
  if (!isValidObjectId(id)) {
    throw new ApiError(400, VMSG.TASK_ID_INVALID);
  }

  const task = await Task.findOneAndUpdate(
    { _id: id, user: userId },
    { isDeleted: true, deletedAt: new Date() },
    { new: true }
  );

  if (!task) {
    throw new ApiError(404, MSG.TASK_NOT_FOUND);
  }

  return task;
};
