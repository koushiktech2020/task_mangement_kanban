import mongoose from "mongoose";
import { Column } from "../models/column.model";
import { Task } from "../models/task.model";
import { ApiError } from "../utils/ApiError";
import { RESPONSE_MESSAGES as MSG } from "../messages/response.messages";
import { VALIDATION_MESSAGES as VMSG } from "../messages/validation.messages";
import { CreateColumnDTO, UpdateColumnDTO, IColumn } from "../types/column.types";

/* ════ ▶ HELPER: VALIDATE OBJECT ID ════ */

const isValidObjectId = (id: string): boolean => mongoose.Types.ObjectId.isValid(id);

/* ════ ▶ ROTATING COLOR PALETTE ════ */
/* Assigned in order as a user creates columns, so each new column gets
   a distinct color automatically without the person having to pick one. */

const COLUMN_COLOR_PALETTE = [
  "#6b7280", // gray
  "#2563eb", // blue
  "#059669", // emerald
  "#d97706", // amber
  "#dc2626", // red
  "#7c3aed", // violet
  "#0891b2", // cyan
  "#db2777", // pink
];

/* ════ ▶ CREATE COLUMN (bound to the logged-in user) ════ */

export const createColumnService = async (
  userId: string,
  body: CreateColumnDTO
): Promise<IColumn> => {
  const existingCount = await Column.countDocuments({ user: userId });

  const column = await Column.create({
    user: userId,
    name: body.name,
    color: body.color || COLUMN_COLOR_PALETTE[existingCount % COLUMN_COLOR_PALETTE.length],
    order: existingCount,
  });

  return column;
};

/* ════ ▶ GET ALL COLUMNS FOR THE LOGGED-IN USER (ordered) ════ */

export const getAllColumnsService = async (userId: string): Promise<IColumn[]> => {
  return Column.find({ user: userId }).sort({ order: 1, createdAt: 1 });
};

/* ════ ▶ UPDATE COLUMN (only if it belongs to the user) ════ */

export const updateColumnService = async (
  userId: string,
  id: string,
  body: UpdateColumnDTO
): Promise<IColumn> => {
  if (!isValidObjectId(id)) {
    throw new ApiError(400, VMSG.COLUMN_ID_INVALID);
  }

  const column = await Column.findOneAndUpdate({ _id: id, user: userId }, body, {
    new: true,
    runValidators: true,
  });

  if (!column) {
    throw new ApiError(404, MSG.COLUMN_NOT_FOUND);
  }

  return column;
};

/* ════ ▶ DELETE COLUMN (only if it belongs to the user) ════ */
/* Cascades: every task still under this column is soft-deleted too,
   since a task can't be left pointing at a column that no longer exists. */

export const deleteColumnService = async (userId: string, id: string): Promise<IColumn> => {
  if (!isValidObjectId(id)) {
    throw new ApiError(400, VMSG.COLUMN_ID_INVALID);
  }

  const column = await Column.findOne({ _id: id, user: userId });

  if (!column) {
    throw new ApiError(404, MSG.COLUMN_NOT_FOUND);
  }

  await Task.updateMany(
    { column: id, user: userId },
    { isDeleted: true, deletedAt: new Date() }
  );

  await Column.deleteOne({ _id: id, user: userId });

  return column;
};

/* ════ ▶ HELPER: VERIFY A COLUMN BELONGS TO THE USER ════ */
/* Used by the task service before assigning/reassigning a task to a column. */

export const assertColumnBelongsToUser = async (userId: string, columnId: string): Promise<void> => {
  if (!isValidObjectId(columnId)) {
    throw new ApiError(400, VMSG.COLUMN_ID_INVALID);
  }

  const column = await Column.findOne({ _id: columnId, user: userId });

  if (!column) {
    throw new ApiError(404, MSG.COLUMN_NOT_FOUND_FOR_TASK);
  }
};
