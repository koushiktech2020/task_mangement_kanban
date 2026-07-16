import { Request, Response, NextFunction } from "express";
import { verifyToken } from "../utils/jwt";
import { ApiError } from "../utils/ApiError";
import { RESPONSE_MESSAGES as MSG } from "../messages/response.messages";

/* ════ ▶ AUTH MIDDLEWARE ════ */
/* Expects header: Authorization: Bearer <token>
   On success attaches decoded payload to req.user, otherwise throws 401 */

export const authMiddleware = (req: Request, res: Response, next: NextFunction): void => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    throw new ApiError(401, MSG.UNAUTHORIZED);
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = verifyToken(token);
    req.user = decoded;
    next();
  } catch (error) {
    throw new ApiError(401, MSG.UNAUTHORIZED);
  }
};
