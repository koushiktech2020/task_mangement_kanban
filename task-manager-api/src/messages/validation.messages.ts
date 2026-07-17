/* ════ ▶ VALIDATION MESSAGES ════ */
/* Centralized so schema files and error output stay consistent and easy to update */

export const VALIDATION_MESSAGES = {
  // Common
  AT_LEAST_ONE_FIELD: "At least one field is required to update",

  // Auth
  NAME_REQUIRED: "Name is required",
  NAME_EMPTY: "Name cannot be empty",
  NAME_MAX: "Name cannot exceed 100 characters",
  EMAIL_REQUIRED: "Email is required",
  EMAIL_INVALID: "Please provide a valid email",
  PASSWORD_REQUIRED: "Password is required",
  PASSWORD_MIN: "Password must be at least 6 characters",

  // Task
  TITLE_REQUIRED: "Title is required",
  TITLE_EMPTY: "Title cannot be empty",
  TITLE_MAX: "Title cannot exceed 150 characters",
  DESCRIPTION_MAX: "Description cannot exceed 1000 characters",
  DUE_DATE_INVALID: "dueDate must be a valid date",
  TASK_ID_INVALID: "Invalid task id",
  COLUMN_ID_REQUIRED: "column is required",
  COLUMN_ID_INVALID: "Invalid column id",

  // Column
  COLUMN_NAME_REQUIRED: "Name is required",
  COLUMN_NAME_EMPTY: "Name cannot be empty",
  COLUMN_NAME_MAX: "Name cannot exceed 50 characters",

  // Task import
  IMPORT_FILE_REQUIRED: "Please attach a .csv, .xls, or .xlsx file",
  IMPORT_FILE_UNREADABLE: "Couldn't read this file — make sure it's a valid .csv, .xls, or .xlsx",
  IMPORT_FILE_EMPTY: "The file has no rows to import",
  IMPORT_TITLE_REQUIRED: "title is required",
  IMPORT_COLUMN_REQUIRED: "column is required",
  IMPORT_ROW_FAILED: "Couldn't create this task",
  IMPORT_TASK_DUPLICATE: "A task with this title already exists in this column",
} as const;
