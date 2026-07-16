import { JwtPayload } from "../user.types";

/* ════ ▶ EXPRESS REQUEST AUGMENTATION ════ */
/* Adds "user" to req, set by authMiddleware after verifying the JWT */

declare global {
  namespace Express {
    interface Request {
      user?: JwtPayload;
    }
  }
}

export {};
