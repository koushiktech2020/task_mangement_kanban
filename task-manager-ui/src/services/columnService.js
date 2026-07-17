import axiosClient from "@/api/axiosClient";
import { API_ENDPOINTS } from "@/constants/apiEndpoints";

/* ════ ▶ COLUMN SERVICE ════ */

export const columnService = {
  /** @returns {Promise<{ columns: object[], count: number }>} */
  getColumns: () => axiosClient.get(API_ENDPOINTS.COLUMNS.BASE),

  /**
   * @param {{ name: string, color?: string }} payload
   * @returns {Promise<object>}
   */
  createColumn: (payload) => axiosClient.post(API_ENDPOINTS.COLUMNS.BASE, payload),

  /**
   * @param {string} id
   * @param {Partial<{ name: string, color: string, order: number }>} payload
   * @returns {Promise<object>}
   */
  updateColumn: (id, payload) => axiosClient.patch(API_ENDPOINTS.COLUMNS.BY_ID(id), payload),

  /** @returns {Promise<object>} the deleted column */
  deleteColumn: (id) => axiosClient.delete(API_ENDPOINTS.COLUMNS.BY_ID(id)),
};
