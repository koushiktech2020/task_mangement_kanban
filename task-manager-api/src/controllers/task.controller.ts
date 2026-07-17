import { Request, Response } from "express";
import {
  createTaskService,
  getAllTasksService,
  getTaskByIdService,
  updateTaskService,
  deleteTaskService,
} from "../services/task.service";
import { importTasksFromFile } from "../services/import.service";
import { asyncHandler } from "../utils/asyncHandler";
import { successResponse } from "../utils/apiResponse";
import { ApiError } from "../utils/ApiError";
import { RESPONSE_MESSAGES as MSG } from "../messages/response.messages";
import { VALIDATION_MESSAGES as VMSG } from "../messages/validation.messages";
import { CreateTaskDTO, UpdateTaskDTO } from "../types/task.types";

/* ════ ▶ CREATE TASK ════ */
/* POST /api/tasks */

export const createTask = asyncHandler(async (req: Request, res: Response) => {
  const body: CreateTaskDTO = req.body;
  const task = await createTaskService(req.user!.id, body);
  res.status(201).json(successResponse(MSG.TASK_CREATED, task));
});

/* ════ ▶ GET ALL TASKS (with optional filters + pagination) ════ */
/* GET /api/tasks?column=&priority=&search=&page=&limit= */

export const getAllTasks = asyncHandler(async (req: Request, res: Response) => {
  const { column, priority, search, page, limit } = req.query as unknown as {
    column?: string;
    priority?: string;
    search?: string;
    page?: number;
    limit?: number;
  };

  const result = await getAllTasksService(req.user!.id, { column, priority, search, page, limit });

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

/* ════ ▶ IMPORT TASKS FROM A CSV/XLSX FILE ════ */
/* POST /api/tasks/import (multipart/form-data, field name "file")
   Creates any columns referenced by name that don't exist yet, then
   creates the tasks one by one in file order. */

export const importTasks = asyncHandler(async (req: Request, res: Response) => {
  if (!req.file) {
    throw new ApiError(400, VMSG.IMPORT_FILE_REQUIRED);
  }

  const summary = await importTasksFromFile(req.user!.id, req.file.buffer);
  res.status(201).json(successResponse(MSG.TASKS_IMPORTED, summary));
});
