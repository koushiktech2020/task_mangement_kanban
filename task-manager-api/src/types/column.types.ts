import { Document, Types } from "mongoose";

/* ════ ▶ COLUMN INTERFACE ════ */

export interface IColumn extends Document {
  _id: Types.ObjectId;
  user: Types.ObjectId;
  name: string;
  color: string;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

/* ════ ▶ REQUEST BODY TYPES ════ */

export interface CreateColumnDTO {
  name: string;
  color?: string;
}

export interface UpdateColumnDTO {
  name?: string;
  color?: string;
  order?: number;
}
