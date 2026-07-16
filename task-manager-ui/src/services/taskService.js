import axiosClient from "@/api/axiosClient";
import { API_ENDPOINTS } from "@/constants/apiEndpoints";

/* ════ ▶ TASK SERVICE ════ */

export const taskService = {
  /**
   * @param {{ status?: string, priority?: string, search?: string, page?: number, limit?: number }} params
   * @returns {Promise<{ tasks: object[], count: number }>}
   */
  getTasks: (params) => axiosClient.get(API_ENDPOINTS.TASKS.BASE, { params }),

  /** @returns {Promise<object>} */
  getTaskById: (id) => axiosClient.get(API_ENDPOINTS.TASKS.BY_ID(id)),

  /**
   * @param {{ title: string, description?: string, status?: string, priority?: string, dueDate?: string }} payload
   * @returns {Promise<object>}
   */
  createTask: (payload) => axiosClient.post(API_ENDPOINTS.TASKS.BASE, payload),

  /**
   * @param {string} id
   * @param {Partial<{ title: string, description: string, status: string, priority: string, dueDate: string }>} payload
   * @returns {Promise<object>}
   */
  updateTask: (id, payload) => axiosClient.patch(API_ENDPOINTS.TASKS.BY_ID(id), payload),

  /** @returns {Promise<object>} the soft-deleted task */
  deleteTask: (id) => axiosClient.delete(API_ENDPOINTS.TASKS.BY_ID(id)),
};
