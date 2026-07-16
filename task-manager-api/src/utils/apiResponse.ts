/* ════ ▶ STANDARD API RESPONSE SHAPE ════ */

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  body?: T;
  error?: string;
}

export const successResponse = <T>(message: string, body?: T): ApiResponse<T> => ({
  success: true,
  message,
  body,
});

export const errorResponse = (message: string, error?: string): ApiResponse<null> => ({
  success: false,
  message,
  error,
});
