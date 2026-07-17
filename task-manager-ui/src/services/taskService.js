import axiosClient from "@/api/axiosClient";
import { API_ENDPOINTS } from "@/constants/apiEndpoints";

/* ════ ▶ TASK SERVICE ════ */

export const taskService = {
  /**
   * @param {{ column?: string, priority?: string, search?: string, page?: number, limit?: number }} params
   * @returns {Promise<{ tasks: object[], count: number }>}
   */
  getTasks: (params) => axiosClient.get(API_ENDPOINTS.TASKS.BASE, { params }),

  /** @returns {Promise<object>} */
  getTaskById: (id) => axiosClient.get(API_ENDPOINTS.TASKS.BY_ID(id)),

  /**
   * @param {{ title: string, description?: string, column: string, priority?: string, dueDate?: string }} payload
   * @returns {Promise<object>}
   */
  createTask: (payload) => axiosClient.post(API_ENDPOINTS.TASKS.BASE, payload),

  /**
   * @param {string} id
   * @param {Partial<{ title: string, description: string, column: string, priority: string, dueDate: string }>} payload
   * @returns {Promise<object>}
   */
  updateTask: (id, payload) => axiosClient.patch(API_ENDPOINTS.TASKS.BY_ID(id), payload),

  /** @returns {Promise<object>} the soft-deleted task */
  deleteTask: (id) => axiosClient.delete(API_ENDPOINTS.TASKS.BY_ID(id)),

  /**
   * Uploads a .csv/.xls/.xlsx file — rows are grouped by their "column"
   * value, missing columns are created, and tasks are added one by one.
   * @param {File} file
   * @returns {Promise<{ totalRows: number, columnsCreated: number, tasksCreated: number, tasks: object[], skipped: { row: number, message: string }[] }>}
   */
  importTasks: (file) => {
    const formData = new FormData();
    formData.append("file", file);
    return axiosClient.post(API_ENDPOINTS.TASKS.IMPORT, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  },
};
