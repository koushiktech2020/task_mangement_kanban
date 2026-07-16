import mongoose from "mongoose";
import { Task } from "../models/task.model";
import { ApiError } from "../utils/ApiError";
import { RESPONSE_MESSAGES as MSG } from "../messages/response.messages";
import { VALIDATION_MESSAGES as VMSG } from "../messages/validation.messages";
import { CreateTaskDTO, UpdateTaskDTO, ITask } from "../types/task.types";

/* ════ ▶ HELPER: VALIDATE OBJECT ID ════ */

const isValidObjectId = (id: string): boolean => mongoose.Types.ObjectId.isValid(id);

/* ════ ▶ TYPES ════ */

export interface GetAllTasksQuery {
  status?: string;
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
/* Body has already passed through Zod validation at the route level,
   so no manual field checks are needed here. */

export const createTaskService = async (userId: string, body: CreateTaskDTO): Promise<ITask> => {
  const task = await Task.create({
    user: userId,
    title: body.title,
    description: body.description,
    status: body.status,
    priority: body.priority,
    dueDate: body.dueDate,
  });

  return task;
};

/* ════ ▶ GET ALL TASKS FOR THE LOGGED-IN USER (filter + pagination) ════ */
/* Soft-deleted tasks are excluded automatically by the model's query middleware. */

export const getAllTasksService = async (
  userId: string,
  query: GetAllTasksQuery
): Promise<PaginatedTasks> => {
  const { status, priority, search } = query;

  const page = Math.max(query.page || 1, 1);
  const limit = Math.max(query.limit || 10, 1);
  const skip = (page - 1) * limit;

  const filter: Record<string, unknown> = { user: userId };
  if (status) filter.status = status;
  if (priority) filter.priority = priority;
  if (search) filter.$text = { $search: search };

  const [tasks, total] = await Promise.all([
    Task.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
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

export const updateTaskService = async (
  userId: string,
  id: string,
  body: UpdateTaskDTO
): Promise<ITask> => {
  if (!isValidObjectId(id)) {
    throw new ApiError(400, VMSG.TASK_ID_INVALID);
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
