/* ════ ▶ RESPONSE MESSAGES ════ */
/* Centralized so controllers/services never hardcode response strings inline */

export const RESPONSE_MESSAGES = {
  // Auth
  USER_REGISTERED: "User registered successfully",
  LOGIN_SUCCESS: "Login successful",
  CURRENT_USER_FETCHED: "Current user fetched successfully",
  EMAIL_ALREADY_EXISTS: "An account with this email already exists",
  INVALID_CREDENTIALS: "Invalid email or password",
  USER_NOT_FOUND: "User not found",
  UNAUTHORIZED: "Unauthorized. Token is missing or invalid",

  // Task
  TASK_CREATED: "Task created successfully",
  TASKS_FETCHED: "Tasks fetched successfully",
  TASK_FETCHED: "Task fetched successfully",
  TASK_UPDATED: "Task updated successfully",
  TASK_DELETED: "Task deleted successfully",
  TASK_NOT_FOUND: "Task not found",
  COLUMN_NOT_FOUND_FOR_TASK: "Column not found",
  TASKS_IMPORTED: "Tasks imported successfully",

  // Column
  COLUMN_CREATED: "Column created successfully",
  COLUMNS_FETCHED: "Columns fetched successfully",
  COLUMN_UPDATED: "Column updated successfully",
  COLUMN_DELETED: "Column deleted successfully",
  COLUMN_NOT_FOUND: "Column not found",

  // Generic
  ROUTE_NOT_FOUND: "Route not found",
  INTERNAL_SERVER_ERROR: "Internal server error",
  VALIDATION_FAILED: "Validation failed",
  INVALID_DATA_FORMAT: "Invalid data format",
} as const;
