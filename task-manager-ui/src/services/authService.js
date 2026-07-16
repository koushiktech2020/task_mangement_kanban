import axiosClient from "@/api/axiosClient";
import { API_ENDPOINTS } from "@/constants/apiEndpoints";

/* ════ ▶ AUTH SERVICE ════ */

export const authService = {
  /**
   * @param {{ name: string, email: string, password: string }} payload
   * @returns {Promise<{ user: object, token: string }>}
   */
  register: (payload) => axiosClient.post(API_ENDPOINTS.AUTH.REGISTER, payload),

  /**
   * @param {{ email: string, password: string }} payload
   * @returns {Promise<{ user: object, token: string }>}
   */
  login: (payload) => axiosClient.post(API_ENDPOINTS.AUTH.LOGIN, payload),

  /** @returns {Promise<object>} the current user */
  getMe: () => axiosClient.get(API_ENDPOINTS.AUTH.ME),
};
