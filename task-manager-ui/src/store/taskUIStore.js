import { create } from "zustand";

/* ════ ▶ TASK UI STORE ════ */
/* Client-only state for the "add/edit task" modal and the "delete task"
   confirm dialog. Kept separate from server state (which lives in
   TanStack Query) and separate from auth state. */

export const useTaskUIStore = create((set) => ({
  // Form modal: null = closed, {} / { column } = create mode, task object = edit mode
  formModalTask: null,
  openCreateModal: (columnId) => set({ formModalTask: columnId ? { column: columnId } : {} }),
  openEditModal: (task) => set({ formModalTask: task }),
  closeFormModal: () => set({ formModalTask: null }),

  // Delete confirm dialog: null = closed, task object = confirming delete
  taskPendingDelete: null,
  openDeleteDialog: (task) => set({ taskPendingDelete: task }),
  closeDeleteDialog: () => set({ taskPendingDelete: null }),
}));
