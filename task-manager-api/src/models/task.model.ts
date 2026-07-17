import { Schema, model } from "mongoose";
import { ITask, TaskPriority } from "../types/task.types";

/* ════ ▶ TASK SCHEMA ════ */

const taskSchema = new Schema<ITask>(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    column: {
      type: Schema.Types.ObjectId,
      ref: "Column",
      required: true,
      index: true,
    },
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      maxlength: [150, "Title cannot exceed 150 characters"],
    },
    description: {
      type: String,
      trim: true,
      maxlength: [1000, "Description cannot exceed 1000 characters"],
      default: "",
    },
    priority: {
      type: String,
      enum: Object.values(TaskPriority),
      default: TaskPriority.MEDIUM,
    },
    dueDate: {
      type: Date,
      default: null,
    },
    order: {
      type: Number,
      required: true,
      default: 0,
    },
    isDeleted: {
      type: Boolean,
      default: false,
    },
    deletedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
      transform: (_doc, ret: Record<string, unknown>) => {
        delete ret._id;
        delete ret.__v;
        return ret;
      },
    },
    toObject: {
      virtuals: true,
      transform: (_doc, ret: Record<string, unknown>) => {
        delete ret._id;
        delete ret.__v;
        return ret;
      },
    },
  }
);

/* ════ ▶ VIRTUAL "id" FIELD (string version of _id, exposed since _id is hidden) ════ */

taskSchema.virtual("id").get(function (this: ITask) {
  return this._id.toHexString();
});

/* ════ ▶ QUERY MIDDLEWARE: AUTO-EXCLUDE SOFT-DELETED TASKS ════ */
/* Applies to find, findOne, findOneAndUpdate, etc. unless isDeleted is explicitly queried */

taskSchema.pre(/^find/, function (this: import("mongoose").Query<unknown, ITask>, next) {
  if (this.getQuery().isDeleted === undefined) {
    this.where({ isDeleted: { $ne: true } });
  }
  next();
});

/* ════ ▶ INDEXES ════ */

taskSchema.index({ column: 1 });
taskSchema.index({ column: 1, order: 1 });
taskSchema.index({ priority: 1 });
taskSchema.index({ isDeleted: 1 });
taskSchema.index({ title: "text", description: "text" });

export const Task = model<ITask>("Task", taskSchema);
