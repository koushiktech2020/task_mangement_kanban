/* ════ ▶ TASK STATUS ════ */
/* Mirrors the backend's TaskStatus enum exactly (task.types.ts) */

export const TASK_STATUS = {
  PENDING: "pending",
  IN_PROGRESS: "in-progress",
  COMPLETED: "completed",
};

/* Board columns, in display order. Each column reads like a signal
   light — the color is the one visual "signature" of this app, so
   it's defined once here and reused everywhere (cards, badges,
   column headers) instead of re-decided per component. */
export const BOARD_COLUMNS = [
  {
    id: TASK_STATUS.PENDING,
    label: "Queued",
    description: "Not started yet",
    color: "var(--color-status-pending)",
  },
  {
    id: TASK_STATUS.IN_PROGRESS,
    label: "In progress",
    description: "Being worked on",
    color: "var(--color-status-progress)",
  },
  {
    id: TASK_STATUS.COMPLETED,
    label: "Done",
    description: "Shipped",
    color: "var(--color-status-completed)",
  },
];

export const TASK_STATUS_OPTIONS = BOARD_COLUMNS.map((column) => ({
  value: column.id,
  label: column.label,
}));

/* ════ ▶ TASK PRIORITY ════ */
/* Mirrors the backend's TaskPriority enum exactly */

export const TASK_PRIORITY = {
  LOW: "low",
  MEDIUM: "medium",
  HIGH: "high",
};

export const PRIORITY_META = {
  [TASK_PRIORITY.LOW]: { label: "Low", color: "var(--color-status-pending)" },
  [TASK_PRIORITY.MEDIUM]: { label: "Medium", color: "var(--color-status-progress)" },
  [TASK_PRIORITY.HIGH]: { label: "High", color: "var(--color-accent)" },
};

export const TASK_PRIORITY_OPTIONS = Object.entries(PRIORITY_META).map(([value, meta]) => ({
  value,
  label: meta.label,
}));
