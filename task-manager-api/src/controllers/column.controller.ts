import { Request, Response } from "express";
import {
  createColumnService,
  getAllColumnsService,
  updateColumnService,
  deleteColumnService,
} from "../services/column.service";
import { asyncHandler } from "../utils/asyncHandler";
import { successResponse } from "../utils/apiResponse";
import { RESPONSE_MESSAGES as MSG } from "../messages/response.messages";
import { CreateColumnDTO, UpdateColumnDTO } from "../types/column.types";

/* ════ ▶ CREATE COLUMN ════ */
/* POST /api/columns */

export const createColumn = asyncHandler(async (req: Request, res: Response) => {
  const body: CreateColumnDTO = req.body;
  const column = await createColumnService(req.user!.id, body);
  res.status(201).json(successResponse(MSG.COLUMN_CREATED, column));
});

/* ════ ▶ GET ALL COLUMNS ════ */
/* GET /api/columns */

export const getAllColumns = asyncHandler(async (req: Request, res: Response) => {
  const columns = await getAllColumnsService(req.user!.id);
  res.status(200).json(successResponse(MSG.COLUMNS_FETCHED, { columns, count: columns.length }));
});

/* ════ ▶ UPDATE COLUMN ════ */
/* PATCH /api/columns/:id */

export const updateColumn = asyncHandler(async (req: Request, res: Response) => {
  const body: UpdateColumnDTO = req.body;
  const column = await updateColumnService(req.user!.id, req.params.id, body);
  res.status(200).json(successResponse(MSG.COLUMN_UPDATED, column));
});

/* ════ ▶ DELETE COLUMN ════ */
/* DELETE /api/columns/:id */

export const deleteColumn = asyncHandler(async (req: Request, res: Response) => {
  const column = await deleteColumnService(req.user!.id, req.params.id);
  res.status(200).json(successResponse(MSG.COLUMN_DELETED, column));
});
