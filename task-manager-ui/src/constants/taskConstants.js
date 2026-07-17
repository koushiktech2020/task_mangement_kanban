/* ════ ▶ TASK PRIORITY ════ */
/* Mirrors the backend's TaskPriority enum exactly */

export const TASK_PRIORITY = {
  LOW: "low",
  MEDIUM: "medium",
  HIGH: "high",
};

export const PRIORITY_META = {
  [TASK_PRIORITY.LOW]: { label: "Low", color: "#6b6f5f" },
  [TASK_PRIORITY.MEDIUM]: { label: "Medium", color: "#0f8a7e" },
  [TASK_PRIORITY.HIGH]: { label: "High", color: "#c1442b" },
};

export const TASK_PRIORITY_OPTIONS = Object.entries(PRIORITY_META).map(([value, meta]) => ({
  value,
  label: meta.label,
}));
