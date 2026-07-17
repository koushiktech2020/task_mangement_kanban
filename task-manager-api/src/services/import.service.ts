import * as XLSX from "xlsx";
import { Column } from "../models/column.model";
import { Task } from "../models/task.model";
import { TaskPriority, ITask } from "../types/task.types";
import { ApiError } from "../utils/ApiError";
import { VALIDATION_MESSAGES as VMSG } from "../messages/validation.messages";

/* ════ ▶ TASK IMPORT (CSV / XLS / XLSX) ════ */
/* Expected header row (case-insensitive): column, title, description,
   priority, dueDate. "column" is matched by name — if a column with that
   name doesn't exist yet for this user, it's created on the fly, in the
   order it's first seen in the file. Tasks are then inserted one row at
   a time (not bulk-inserted) so each task's order lines up with its
   position in the sheet, and a column created mid-file is immediately
   available to later rows referencing it.

   A row missing a title or column is skipped rather than failing the
   whole import — the summary reports exactly which rows were skipped
   and why, so the person can fix just those rows and re-upload.

   Duplicate detection: a task is considered "existing" if a task with
   the same title (case-insensitive, trimmed) already exists in the
   same column for this user — either from before the import, or from
   an earlier row in this same file. Such rows are skipped (not
   inserted) and counted separately in the summary. */

interface RawRow {
  [key: string]: unknown;
}

interface ParsedRow {
  column?: string;
  title?: string;
  description?: string;
  priority?: string;
  dueDate?: string | number;
}

interface RowIssue {
  row: number;
  message: string;
}

export interface ImportSummary {
  totalRows: number;
  columnsCreated: number;
  tasksCreated: number;
  existingTaskCount: number;
  tasks: ITask[];
  skipped: RowIssue[];
}

/* ════ ▶ ROTATING COLOR PALETTE (kept in sync with column.service) ════ */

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

/* ════ ▶ HELPER: NORMALIZE A SHEET ROW (header names vary in case/spacing) ════ */

const normalizeRow = (row: RawRow): ParsedRow => {
  const lower: Record<string, unknown> = {};
  for (const key of Object.keys(row)) {
    lower[key.trim().toLowerCase()] = row[key];
  }

  const asString = (value: unknown): string | undefined => {
    if (value === undefined || value === null) return undefined;
    const str = String(value).trim();
    return str.length > 0 ? str : undefined;
  };

  return {
    column: asString(lower.column),
    title: asString(lower.title),
    description: asString(lower.description),
    priority: asString(lower.priority)?.toLowerCase(),
    dueDate: (lower.duedate ?? lower["due date"]) as string | number | undefined,
  };
};

/* ════ ▶ HELPER: PARSE A DUE DATE CELL (Excel serial number or text) ════ */

const parseDueDate = (value: string | number | undefined): Date | null => {
  if (value === undefined || value === "") return null;

  if (typeof value === "number") {
    const parsed = XLSX.SSF.parse_date_code(value);
    if (!parsed) return null;
    return new Date(parsed.y, parsed.m - 1, parsed.d);
  }

  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
};

/* ════ ▶ IMPORT TASKS FROM AN UPLOADED FILE BUFFER ════ */

export const importTasksFromFile = async (
  userId: string,
  fileBuffer: Buffer
): Promise<ImportSummary> => {
  let workbook: XLSX.WorkBook;
  try {
    workbook = XLSX.read(fileBuffer, { type: "buffer" });
  } catch {
    throw new ApiError(400, VMSG.IMPORT_FILE_UNREADABLE);
  }

  const sheetName = workbook.SheetNames[0];
  if (!sheetName) {
    throw new ApiError(400, VMSG.IMPORT_FILE_EMPTY);
  }

  const rawRows = XLSX.utils.sheet_to_json<RawRow>(workbook.Sheets[sheetName], { defval: "" });

  if (rawRows.length === 0) {
    throw new ApiError(400, VMSG.IMPORT_FILE_EMPTY);
  }

  /* Existing columns for this user, keyed by lowercase name for lookup */
  const existingColumns = await Column.find({ user: userId });
  const columnIdByName = new Map<string, string>();
  existingColumns.forEach((col) => columnIdByName.set(col.name.trim().toLowerCase(), col._id.toHexString()));
  let nextColumnOrder = existingColumns.length;

  /* Running per-column task counts, so imported tasks append after whatever already exists */
  const nextTaskOrderByColumn = new Map<string, number>();
  const nextTaskOrder = async (columnId: string): Promise<number> => {
    if (!nextTaskOrderByColumn.has(columnId)) {
      const count = await Task.countDocuments({ user: userId, column: columnId });
      nextTaskOrderByColumn.set(columnId, count);
    }
    return nextTaskOrderByColumn.get(columnId) as number;
  };

  /* Per-column set of existing task titles (lowercased), lazily loaded on first
     reference so a freshly-created column doesn't need a query. Titles created
     during this same import are added immediately, so duplicate rows within
     the file itself are also caught. */
  const existingTitlesByColumn = new Map<string, Set<string>>();
  const getExistingTitles = async (columnId: string): Promise<Set<string>> => {
    if (!existingTitlesByColumn.has(columnId)) {
      const existingTasks = await Task.find({ user: userId, column: columnId })
        .select("title")
        .lean<{ title: string }[]>();
      existingTitlesByColumn.set(
        columnId,
        new Set(existingTasks.map((t) => t.title.trim().toLowerCase()))
      );
    }
    return existingTitlesByColumn.get(columnId) as Set<string>;
  };

  const summary: ImportSummary = {
    totalRows: rawRows.length,
    columnsCreated: 0,
    tasksCreated: 0,
    existingTaskCount: 0,
    tasks: [],
    skipped: [],
  };

  for (let i = 0; i < rawRows.length; i++) {
    const rowNumber = i + 2; // +1 for header row, +1 for 1-indexing
    const row = normalizeRow(rawRows[i]);

    if (!row.title) {
      summary.skipped.push({ row: rowNumber, message: VMSG.IMPORT_TITLE_REQUIRED });
      continue;
    }
    if (!row.column) {
      summary.skipped.push({ row: rowNumber, message: VMSG.IMPORT_COLUMN_REQUIRED });
      continue;
    }

    try {
      const columnKey = row.column.toLowerCase();
      let columnId = columnIdByName.get(columnKey);

      if (!columnId) {
        const createdColumn = await Column.create({
          user: userId,
          name: row.column,
          color: COLUMN_COLOR_PALETTE[nextColumnOrder % COLUMN_COLOR_PALETTE.length],
          order: nextColumnOrder,
        });
        nextColumnOrder += 1;
        columnId = createdColumn._id.toHexString();
        columnIdByName.set(columnKey, columnId);
        summary.columnsCreated += 1;
      }

      const titleKey = row.title.trim().toLowerCase();
      const existingTitles = await getExistingTitles(columnId);

      if (existingTitles.has(titleKey)) {
        summary.existingTaskCount += 1;
        summary.skipped.push({ row: rowNumber, message: VMSG.IMPORT_TASK_DUPLICATE });
        continue;
      }

      const priority = Object.values(TaskPriority).includes(row.priority as TaskPriority)
        ? (row.priority as TaskPriority)
        : TaskPriority.MEDIUM;

      const order = await nextTaskOrder(columnId);

      const createdTask = await Task.create({
        user: userId,
        column: columnId,
        title: row.title,
        description: row.description || "",
        priority,
        dueDate: parseDueDate(row.dueDate),
        order,
      });

      existingTitles.add(titleKey);
      nextTaskOrderByColumn.set(columnId, order + 1);
      summary.tasksCreated += 1;
      summary.tasks.push(createdTask);
    } catch (error) {
      summary.skipped.push({
        row: rowNumber,
        message: error instanceof Error ? error.message : VMSG.IMPORT_ROW_FAILED,
      });
    }
  }

  return summary;
};
