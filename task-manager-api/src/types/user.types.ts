import { Document, Types } from "mongoose";

/* ════ ▶ USER INTERFACE ════ */

export interface IUser extends Document {
  _id: Types.ObjectId;
  name: string;
  email: string;
  password: string;
  createdAt: Date;
  updatedAt: Date;
  comparePassword(candidate: string): Promise<boolean>;
}

/* ════ ▶ REQUEST BODY TYPES ════ */

export interface RegisterUserDTO {
  name: string;
  email: string;
  password: string;
}

export interface LoginUserDTO {
  email: string;
  password: string;
}

/* ════ ▶ JWT PAYLOAD ════ */

export interface JwtPayload {
  id: string;
  email: string;
}
