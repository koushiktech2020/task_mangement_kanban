import multer, { FileFilterCallback } from "multer";
import { Request } from "express";
import { ApiError } from "../utils/ApiError";
import { VALIDATION_MESSAGES as VMSG } from "../messages/validation.messages";

/* ════ ▶ TASK IMPORT UPLOAD ════ */
/* In-memory storage (no disk write) — the file is small and only needed
   long enough to parse it in the import service, so keeping it as a
   buffer on req.file is simpler than managing a temp-file lifecycle. */

const ALLOWED_MIME_TYPES = [
  "text/csv",
  "application/csv",
  "application/vnd.ms-excel",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
];

const ALLOWED_EXTENSIONS = /\.(csv|xls|xlsx)$/i;

const fileFilter = (_req: Request, file: Express.Multer.File, cb: FileFilterCallback): void => {
  const isAllowed = ALLOWED_MIME_TYPES.includes(file.mimetype) || ALLOWED_EXTENSIONS.test(file.originalname);

  if (!isAllowed) {
    cb(new ApiError(400, VMSG.IMPORT_FILE_UNREADABLE) as unknown as Error);
    return;
  }

  cb(null, true);
};

export const uploadTasksFile = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter,
}).single("file");
