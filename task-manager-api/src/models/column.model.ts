import { Schema, model } from "mongoose";
import { IColumn } from "../types/column.types";

/* ════ ▶ COLUMN SCHEMA ════ */
/* A user-defined board column (e.g. "Queued", "In Review", "Blocked").
   Tasks reference a column via Task.column instead of a fixed status enum. */

const columnSchema = new Schema<IColumn>(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      maxlength: [50, "Name cannot exceed 50 characters"],
    },
    color: {
      type: String,
      default: "#6b7280",
    },
    order: {
      type: Number,
      required: true,
      default: 0,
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

/* ════ ▶ VIRTUAL "id" FIELD ════ */

columnSchema.virtual("id").get(function (this: IColumn) {
  return this._id.toHexString();
});

/* ════ ▶ INDEXES ════ */

columnSchema.index({ user: 1, order: 1 });

export const Column = model<IColumn>("Column", columnSchema);
