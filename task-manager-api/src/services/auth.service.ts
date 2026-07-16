import { User } from "../models/user.model";
import { ApiError } from "../utils/ApiError";
import { signToken } from "../utils/jwt";
import { RESPONSE_MESSAGES as MSG } from "../messages/response.messages";
import { RegisterUserDTO, LoginUserDTO, IUser } from "../types/user.types";

/* ════ ▶ TYPES ════ */

export interface AuthResult {
  user: IUser;
  token: string;
}

/* ════ ▶ REGISTER ════ */
/* Body has already passed through Zod validation at the route level. */

export const registerUserService = async (body: RegisterUserDTO): Promise<AuthResult> => {
  const { name, email, password } = body;

  const existingUser = await User.findOne({ email: email.toLowerCase() });
  if (existingUser) {
    throw new ApiError(409, MSG.EMAIL_ALREADY_EXISTS);
  }

  const user = await User.create({ name, email, password });

  const token = signToken({ id: user._id.toHexString(), email: user.email });

  return { user, token };
};

/* ════ ▶ LOGIN ════ */

export const loginUserService = async (body: LoginUserDTO): Promise<AuthResult> => {
  const { email, password } = body;

  const user = await User.findOne({ email: email.toLowerCase() }).select("+password");
  if (!user) {
    throw new ApiError(401, MSG.INVALID_CREDENTIALS);
  }

  const isPasswordValid = await user.comparePassword(password);
  if (!isPasswordValid) {
    throw new ApiError(401, MSG.INVALID_CREDENTIALS);
  }

  const token = signToken({ id: user._id.toHexString(), email: user.email });

  return { user, token };
};

/* ════ ▶ GET CURRENT USER (ME) ════ */

export const getCurrentUserService = async (userId: string): Promise<IUser> => {
  const user = await User.findById(userId);

  if (!user) {
    throw new ApiError(404, MSG.USER_NOT_FOUND);
  }

  return user;
};
