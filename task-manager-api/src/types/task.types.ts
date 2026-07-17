import { Document, Types } from "mongoose";

/* ════ ▶ TASK ENUMS ════ */

export enum TaskPriority {
  LOW = "low",
  MEDIUM = "medium",
  HIGH = "high",
}

/* ════ ▶ TASK INTERFACE ════ */
/* A task belongs to one of the user's own columns (board.status is now
   fully user-defined instead of a fixed pending/in-progress/completed enum).
   `order` positions it within that column, for drag-to-reorder. */

export interface ITask extends Document {
  _id: Types.ObjectId;
  user: Types.ObjectId;
  column: Types.ObjectId;
  title: string;
  description?: string;
  priority: TaskPriority;
  dueDate?: Date;
  order: number;
  isDeleted: boolean;
  deletedAt?: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

/* ════ ▶ REQUEST BODY TYPES ════ */
/* dueDate is a Date here because the Zod validation middleware (z.coerce.date())
   already converts the incoming string to a Date before it reaches the controller */

export interface CreateTaskDTO {
  title: string;
  description?: string;
  column: string;
  priority?: TaskPriority;
  dueDate?: Date;
  order?: number;
}

export interface UpdateTaskDTO {
  title?: string;
  description?: string;
  column?: string;
  priority?: TaskPriority;
  dueDate?: Date;
  order?: number;
}
