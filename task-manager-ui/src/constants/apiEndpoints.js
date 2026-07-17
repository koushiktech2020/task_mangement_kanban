/* ════ ▶ API ENDPOINTS ════ */
/* Relative to the axios instance's baseURL (see api/axiosClient.js) */

export const API_ENDPOINTS = {
  AUTH: {
    REGISTER: "/auth/register",
    LOGIN: "/auth/login",
    ME: "/auth/me",
  },
  COLUMNS: {
    BASE: "/columns",
    BY_ID: (id) => `/columns/${id}`,
  },
  TASKS: {
    BASE: "/tasks",
    BY_ID: (id) => `/tasks/${id}`,
    IMPORT: "/tasks/import",
  },
};
