import { Request, Response, NextFunction, RequestHandler } from "express";

/* ════ ▶ ASYNC HANDLER WRAPPER ════ */
/* Wraps async route handlers so rejected promises are forwarded to next() */

export const asyncHandler = (fn: RequestHandler): RequestHandler => {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};
