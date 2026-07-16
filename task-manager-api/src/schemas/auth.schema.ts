import { z } from "zod";
import { VALIDATION_MESSAGES as MSG } from "../messages/validation.messages";

/* ════ ▶ REGISTER SCHEMA ════ */
/* .strict() rejects the payload (instead of silently stripping) if it
   contains any key not defined below — e.g. an accidental "test" field */

export const registerSchema = z
  .object({
    name: z
      .string({ error: MSG.NAME_REQUIRED })
      .trim()
      .min(1, MSG.NAME_EMPTY)
      .max(100, MSG.NAME_MAX),
    email: z
      .string({ error: MSG.EMAIL_REQUIRED })
      .trim()
      .toLowerCase()
      .pipe(z.email(MSG.EMAIL_INVALID)),
    password: z.string({ error: MSG.PASSWORD_REQUIRED }).min(6, MSG.PASSWORD_MIN),
  })
  .strict();

/* ════ ▶ LOGIN SCHEMA ════ */

export const loginSchema = z
  .object({
    email: z
      .string({ error: MSG.EMAIL_REQUIRED })
      .trim()
      .toLowerCase()
      .pipe(z.email(MSG.EMAIL_INVALID)),
    password: z.string({ error: MSG.PASSWORD_REQUIRED }).min(1, MSG.PASSWORD_REQUIRED),
  })
  .strict();

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
