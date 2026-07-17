import { Request, Response, NextFunction } from "express";
import { ApiError } from "../utils/ApiError";
import { errorResponse } from "../utils/apiResponse";
import { RESPONSE_MESSAGES as MSG } from "../messages/response.messages";

/* ════ ▶ 404 NOT FOUND HANDLER ════ */

export const notFoundHandler = (req: Request, res: Response): void => {
  res
    .status(404)
    .json(errorResponse(`${MSG.ROUTE_NOT_FOUND}: ${req.method} ${req.originalUrl}`));
};

/* ════ ▶ GLOBAL ERROR HANDLER ════ */

export const globalErrorHandler = (
  err: Error,
  req: Request,
  res: Response,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  next: NextFunction
): void => {
  console.error("🔥 Error:", err.message);

  if (err instanceof ApiError) {
    res.status(err.statusCode).json(errorResponse(err.message));
    return;
  }

  // Mongoose validation error
  if (err.name === "ValidationError") {
    res.status(400).json(errorResponse(MSG.VALIDATION_FAILED, err.message));
    return;
  }

  // Mongoose cast error (invalid ObjectId etc.)
  if (err.name === "CastError") {
    res.status(400).json(errorResponse(MSG.INVALID_DATA_FORMAT, err.message));
    return;
  }

  // Multer upload errors (file too large, unexpected field name, etc.)
  if (err.name === "MulterError") {
    res.status(400).json(errorResponse(err.message));
    return;
  }

  res.status(500).json(errorResponse(MSG.INTERNAL_SERVER_ERROR, err.message));
};
