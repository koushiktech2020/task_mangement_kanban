/* ════ ▶ DATE FORMATTING ════ */

/** "2026-07-25" style input/output for <input type="date"> */
export const toDateInputValue = (value) => {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toISOString().slice(0, 10);
};

/** Short, human-friendly display date, e.g. "25 Jul" */
export const formatShortDate = (value) => {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  return new Intl.DateTimeFormat("en-US", { day: "numeric", month: "short" }).format(date);
};

/** Whether a due date is in the past (and the task isn't done) */
export const isOverdue = (value, status) => {
  if (!value || status === "completed") return false;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return date < today;
};
