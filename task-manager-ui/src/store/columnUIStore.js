import { create } from "zustand";

/* ════ ▶ COLUMN UI STORE ════ */

export const useColumnUIStore = create((set) => ({
  // "Add column" inline form: false = closed, true = open
  isAddingColumn: false,
  openAddColumn: () => set({ isAddingColumn: true }),
  closeAddColumn: () => set({ isAddingColumn: false }),

  // Delete confirm dialog: null = closed, column object = confirming delete
  columnPendingDelete: null,
  openDeleteColumnDialog: (column) => set({ columnPendingDelete: column }),
  closeDeleteColumnDialog: () => set({ columnPendingDelete: null }),
}));
