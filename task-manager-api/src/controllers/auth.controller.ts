import { Request, Response } from "express";
import {
  registerUserService,
  loginUserService,
  getCurrentUserService,
} from "../services/auth.service";
import { asyncHandler } from "../utils/asyncHandler";
import { successResponse } from "../utils/apiResponse";
import { RESPONSE_MESSAGES as MSG } from "../messages/response.messages";
import { RegisterUserDTO, LoginUserDTO } from "../types/user.types";

/* ════ ▶ REGISTER ════ */
/* POST /api/auth/register */

export const register = asyncHandler(async (req: Request, res: Response) => {
  const body: RegisterUserDTO = req.body;
  const { user, token } = await registerUserService(body);
  res.status(201).json(successResponse(MSG.USER_REGISTERED, { user, token }));
});

/* ════ ▶ LOGIN ════ */
/* POST /api/auth/login */

export const login = asyncHandler(async (req: Request, res: Response) => {
  const body: LoginUserDTO = req.body;
  const { user, token } = await loginUserService(body);
  res.status(200).json(successResponse(MSG.LOGIN_SUCCESS, { user, token }));
});

/* ════ ▶ GET CURRENT LOGGED-IN USER ════ */
/* GET /api/auth/me */

export const getMe = asyncHandler(async (req: Request, res: Response) => {
  const user = await getCurrentUserService(req.user!.id);
  res.status(200).json(successResponse(MSG.CURRENT_USER_FETCHED, user));
});
