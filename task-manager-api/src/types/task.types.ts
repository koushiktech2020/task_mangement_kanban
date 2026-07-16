import { Document, Types } from "mongoose";

/* ════ ▶ TASK ENUMS ════ */

export enum TaskStatus {
  PENDING = "pending",
  IN_PROGRESS = "in-progress",
  COMPLETED = "completed",
}

export enum TaskPriority {
  LOW = "low",
  MEDIUM = "medium",
  HIGH = "high",
}

/* ════ ▶ TASK INTERFACE ════ */

export interface ITask extends Document {
  _id: Types.ObjectId;
  user: Types.ObjectId;
  title: string;
  description?: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate?: Date;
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
  status?: TaskStatus;
  priority?: TaskPriority;
  dueDate?: Date;
}

export interface UpdateTaskDTO {
  title?: string;
  description?: string;
  status?: TaskStatus;
  priority?: TaskPriority;
  dueDate?: Date;
}
