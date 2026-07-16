import { Request, Response } from "express";
import {
  createTaskService,
  getAllTasksService,
  getTaskByIdService,
  updateTaskService,
  deleteTaskService,
} from "../services/task.service";
import { asyncHandler } from "../utils/asyncHandler";
import { successResponse } from "../utils/apiResponse";
import { RESPONSE_MESSAGES as MSG } from "../messages/response.messages";
import { CreateTaskDTO, UpdateTaskDTO } from "../types/task.types";

/* ════ ▶ CREATE TASK ════ */
/* POST /api/tasks */

export const createTask = asyncHandler(async (req: Request, res: Response) => {
  const body: CreateTaskDTO = req.body;
  const task = await createTaskService(req.user!.id, body);
  res.status(201).json(successResponse(MSG.TASK_CREATED, task));
});

/* ════ ▶ GET ALL TASKS (with optional filters + pagination) ════ */
/* GET /api/tasks?status=&priority=&search=&page=&limit= */

export const getAllTasks = asyncHandler(async (req: Request, res: Response) => {
  const { status, priority, search, page, limit } = req.query as unknown as {
    status?: string;
    priority?: string;
    search?: string;
    page?: number;
    limit?: number;
  };

  const result = await getAllTasksService(req.user!.id, { status, priority, search, page, limit });

  res.status(200).json(successResponse(MSG.TASKS_FETCHED, result));
});

/* ════ ▶ GET SINGLE TASK BY ID ════ */
/* GET /api/tasks/:id */

export const getTaskById = asyncHandler(async (req: Request, res: Response) => {
  const task = await getTaskByIdService(req.user!.id, req.params.id);
  res.status(200).json(successResponse(MSG.TASK_FETCHED, task));
});

/* ════ ▶ UPDATE TASK ════ */
/* PATCH /api/tasks/:id */

export const updateTask = asyncHandler(async (req: Request, res: Response) => {
  const body: UpdateTaskDTO = req.body;
  const task = await updateTaskService(req.user!.id, req.params.id, body);
  res.status(200).json(successResponse(MSG.TASK_UPDATED, task));
});

/* ════ ▶ DELETE TASK (soft delete) ════ */
/* DELETE /api/tasks/:id */

export const deleteTask = asyncHandler(async (req: Request, res: Response) => {
  const task = await deleteTaskService(req.user!.id, req.params.id);
  res.status(200).json(successResponse(MSG.TASK_DELETED, task));
});
